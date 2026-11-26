import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  updateDoc,
  writeBatch,
  type DocumentData,
  type QueryDocumentSnapshot,
  type Unsubscribe,
} from "firebase/firestore";

import { AppNotification, NewNotification } from "@/data/notifications";
import type { CategoryId } from "@/data/services";
import { db } from "../config/firebase";

/* --------------------------------- types --------------------------------- */

export type BookingStatus = "upcoming" | "completed" | "cancelled";
export type PaymentMethod = "cash" | "transfer";

export type BookingLine = { name: string; price: number };

export type Booking = {
  id: string;
  reference: string;
  providerId: string;
  providerName: string;
  categoryId: CategoryId;
  area: string;
  lines: BookingLine[];
  subtotal: number;
  serviceFee: number;
  discount: number;
  promo?: string;
  total: number;
  /** yyyy-mm-dd, local */
  dateKey: string;
  slot: string;
  /** Local timestamp of the appointment start. */
  scheduledAt: number;
  address: string;
  notes?: string;
  payment: PaymentMethod;
  status: BookingStatus;
  createdAt: number;
  rating?: number;
  review?: string;
};

export type NewBooking = Omit<Booking, "id" | "reference" | "status" | "createdAt" | "rating" | "review">;

export type Result = { ok: true; id: string; booking?: Booking } | { ok: false; error: string };

/* -------------------------------- helpers -------------------------------- */

/** Business-rule failure with a message that is safe to show to the customer. */
export class BookingError extends Error {}

const makeRef = () => "FX" + Math.random().toString(36).slice(2, 9).toUpperCase();

const col = (uid: string, name: string) => collection(db, "users", uid, name);

function friendlyError(e: unknown): string {
  const code = (e as { code?: string })?.code ?? "";
  if (code === "unavailable" || code === "deadline-exceeded")
    return "Can't reach the server. Check your connection and try again.";
  if (code === "permission-denied") return "You don't have permission to do that. Please sign in again.";
  if (code === "failed-precondition" || code === "aborted") return "That took too long. Please try again.";
  return "Something went wrong. Please try again.";
}

async function run(fn: () => Promise<{ id: string; booking?: Booking }>): Promise<Result> {
  try {
    return { ok: true, ...(await fn()) };
  } catch (e) {
    if (e instanceof BookingError) return { ok: false, error: e.message };
    console.error("[bookings]", e);
    return { ok: false, error: friendlyError(e) };
  }
}

const notice = (n: NewNotification) => ({ ...n, ts: Date.now(), unread: true });

/* -------------------------------- mapping -------------------------------- */

const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : 0);

function toBooking(d: QueryDocumentSnapshot<DocumentData>): Booking {
  const x = d.data();
  return {
    id: d.id,
    reference: x.reference ?? "",
    providerId: x.providerId ?? "",
    providerName: x.providerName ?? "",
    categoryId: x.categoryId,
    area: x.area ?? "",
    lines: Array.isArray(x.lines) ? x.lines : [],
    subtotal: num(x.subtotal),
    serviceFee: num(x.serviceFee),
    discount: num(x.discount),
    promo: x.promo,
    total: num(x.total),
    dateKey: x.dateKey ?? "",
    slot: x.slot ?? "",
    scheduledAt: num(x.scheduledAt),
    address: x.address ?? "",
    notes: x.notes,
    payment: x.payment === "transfer" ? "transfer" : "cash",
    status: x.status === "completed" || x.status === "cancelled" ? x.status : "upcoming",
    createdAt: num(x.createdAt),
    rating: typeof x.rating === "number" ? x.rating : undefined,
    review: x.review,
  };
}

function toNotification(d: QueryDocumentSnapshot<DocumentData>): AppNotification {
  const x = d.data();
  return {
    id: d.id,
    title: x.title ?? "",
    desc: x.desc ?? "",
    detail: x.detail ?? "",
    icon: x.icon ?? "notifications",
    type: x.type ?? "Account",
    ts: num(x.ts),
    unread: x.unread === true,
    action: x.action,
  };
}

/* ------------------------------ subscriptions ----------------------------- */

function makeSub<T>(
  name: string,
  order: [string, "asc" | "desc"],
  max: number,
  map: (d: QueryDocumentSnapshot<DocumentData>) => T,
) {
  return (uid: string, onData: (items: T[]) => void, onError: (e: unknown) => void): Unsubscribe =>
    onSnapshot(
      query(col(uid, name), orderBy(order[0], order[1]), limit(max)),
      (snap) => onData(snap.docs.map(map)),
      onError,
    );
}

export const subscribeBookings = makeSub("bookings", ["createdAt", "desc"], 200, toBooking);
export const subscribeNotifications = makeSub("notifications", ["ts", "desc"], 50, toNotification);

/* -------------------------------- actions --------------------------------- */

export function createBooking(uid: string, input: NewBooking): Promise<Result> {
  return run(async () => {
    if (!input.lines.length) throw new BookingError("Choose at least one service.");
    if (!input.address.trim()) throw new BookingError("Add the address where the job should happen.");
    if (input.scheduledAt <= Date.now()) throw new BookingError("Pick a date and time in the future.");

    const ref = doc(col(uid, "bookings"));
    const notifRef = doc(col(uid, "notifications"));
    const data = {
      ...input,
      reference: makeRef(),
      status: "upcoming" as const,
      createdAt: Date.now(),
    };
    // Firestore rejects `undefined` values.
    const clean = Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined));

    const batch = writeBatch(db);
    batch.set(ref, clean);
    batch.set(
      notifRef,
      notice({
        title: "Booking confirmed",
        desc: `${input.providerName} · ${input.slot}`,
        detail: `Your booking with ${input.providerName} is confirmed for ${input.slot} at ${input.address}. Reference ${data.reference}. You can reschedule by cancelling and booking a new slot.`,
        icon: "checkmark-circle",
        type: "Bookings",
        action: { label: "View booking", route: `/booking/${ref.id}` },
      }),
    );
    await batch.commit();
    return { id: ref.id, booking: { id: ref.id, ...(clean as Omit<Booking, "id">) } };
  });
}

export function cancelBooking(uid: string, id: string): Promise<Result> {
  return run(async () => {
    const ref = doc(col(uid, "bookings"), id);
    const notifRef = doc(col(uid, "notifications"));
    await runTransaction(db, async (t) => {
      const snap = await t.get(ref);
      if (!snap.exists()) throw new BookingError("Booking not found.");
      const b = snap.data();
      if (b.status !== "upcoming") throw new BookingError("Only upcoming bookings can be cancelled.");
      t.update(ref, { status: "cancelled", cancelledAt: Date.now() });
      t.set(
        notifRef,
        notice({
          title: "Booking cancelled",
          desc: `${b.providerName} · ${b.slot}`,
          detail: `Your booking ${b.reference} with ${b.providerName} was cancelled. You haven't been charged.`,
          icon: "close-circle",
          type: "Bookings",
          action: { label: "Book again", route: `/provider/${b.providerId}` },
        }),
      );
    });
    return { id };
  });
}

/** The customer confirms the job was done. */
export function completeBooking(uid: string, id: string): Promise<Result> {
  return run(async () => {
    const ref = doc(col(uid, "bookings"), id);
    await runTransaction(db, async (t) => {
      const snap = await t.get(ref);
      if (!snap.exists()) throw new BookingError("Booking not found.");
      if (snap.data().status !== "upcoming") throw new BookingError("This booking is already closed.");
      t.update(ref, { status: "completed", completedAt: Date.now() });
    });
    return { id };
  });
}

export function rateBooking(uid: string, id: string, rating: number, review: string): Promise<Result> {
  return run(async () => {
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) throw new BookingError("Choose a rating from 1 to 5.");
    const ref = doc(col(uid, "bookings"), id);
    await runTransaction(db, async (t) => {
      const snap = await t.get(ref);
      if (!snap.exists()) throw new BookingError("Booking not found.");
      const b = snap.data();
      if (b.status !== "completed") throw new BookingError("You can rate a job once it's completed.");
      if (typeof b.rating === "number") throw new BookingError("You've already rated this job.");
      t.update(ref, { rating, ...(review.trim() ? { review: review.trim() } : {}) });
    });
    return { id };
  });
}

export const markNotificationRead = (uid: string, id: string) =>
  updateDoc(doc(col(uid, "notifications"), id), { unread: false });

export async function markAllNotificationsRead(uid: string, ids: string[]) {
  if (!ids.length) return;
  const batch = writeBatch(db);
  ids.forEach((id) => batch.update(doc(col(uid, "notifications"), id), { unread: false }));
  await batch.commit();
}
