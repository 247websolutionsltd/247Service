import {
  arrayRemove,
  arrayUnion,
  collection,
  doc,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  setDoc,
  type DocumentSnapshot,
  type Unsubscribe,
} from "firebase/firestore";

import { welcomeNotifications } from "@/data/notifications";
import type { User } from "firebase/auth";
import { db } from "../config/firebase";

export type UserProfile = {
  uid: string;
  email?: string;
  displayName?: string;
  photoURL?: string;
  phone?: string;
  /** Default service address pre-filled at checkout. */
  address?: string;
  referralCode: string;
  /** Provider ids the customer has saved. */
  favorites: string[];
};

export const userRef = (uid: string) => doc(db, "users", uid);

/* ------------------------------ generators ------------------------------- */

const digits = (n: number) =>
  Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join("");

export function generateReferralCode(name?: string | null) {
  const letters = (name ?? "")
    .replace(/[^a-zA-Z]/g, "")
    .toUpperCase()
    .slice(0, 3)
    .padEnd(3, "F");
  return letters + digits(4);
}

/* -------------------------------- mapping -------------------------------- */

export function toProfile(snap: DocumentSnapshot): UserProfile | null {
  if (!snap.exists()) return null;
  const d = snap.data();
  return {
    uid: snap.id,
    email: d.email,
    displayName: d.displayName,
    photoURL: d.photoURL,
    // older docs stored this as `phoneNumber`
    phone: d.phone ?? d.phoneNumber ?? "",
    address: d.address ?? "",
    referralCode: d.referralCode ?? "",
    favorites: Array.isArray(d.favorites)
      ? d.favorites.filter((x: unknown) => typeof x === "string")
      : [],
  };
}

/* ------------------------------ operations ------------------------------- */

type AccountExtra = { displayName?: string; phone?: string };

/**
 * Idempotent: creates the profile document for a new customer (referral code, welcome
 * notifications) and fills in anything missing on existing documents. Safe to call on every sign-in.
 *
 * Sign-up triggers this twice at almost the same moment (the auth listener and the sign-up handler).
 * Two concurrent "create" transactions make the loser fail with `already-exists`, so calls for the
 * same user are queued one after another: the second one then sees the document and just fills in
 * the name and phone.
 */
const queue = new Map<string, Promise<void>>();

export function ensureUserAccount(
  user: User,
  extra: AccountExtra = {},
): Promise<void> {
  const previous = queue.get(user.uid) ?? Promise.resolve();
  const next = previous
    .catch(() => undefined)
    .then(() => ensureOnce(user, extra));
  queue.set(user.uid, next);
  next
    .catch(() => undefined)
    .then(() => {
      if (queue.get(user.uid) === next) queue.delete(user.uid);
    });
  return next;
}

async function ensureOnce(user: User, extra: AccountExtra): Promise<void> {
  try {
    await writeAccount(user, extra);
  } catch (e) {
    // another device or tab created the document between our read and write: run once more as an update
    if ((e as { code?: string })?.code === "already-exists")
      return writeAccount(user, extra);
    throw e;
  }
}

async function writeAccount(user: User, extra: AccountExtra): Promise<void> {
  const ref = userRef(user.uid);
  const displayName =
    extra.displayName?.trim() || user.displayName || undefined;

  await runTransaction(db, async (t) => {
    const snap = await t.get(ref);

    if (!snap.exists()) {
      t.set(ref, {
        uid: user.uid,
        ...(user.email ? { email: user.email } : {}),
        ...(displayName ? { displayName } : {}),
        ...(user.photoURL ? { photoURL: user.photoURL } : {}),
        phone: extra.phone?.trim() ?? "",
        address: "",
        referralCode: generateReferralCode(displayName),
        favorites: [],
        createdAt: Date.now(),
        updatedAt: serverTimestamp(),
      });
      const now = Date.now();
      welcomeNotifications(displayName?.split(" ")[0]).forEach((n, i) => {
        t.set(doc(collection(db, "users", user.uid, "notifications")), {
          ...n,
          ts: now - i,
          unread: true,
        });
      });
      return;
    }

    const d = snap.data();
    const patch: Record<string, unknown> = {};
    if (!d.referralCode)
      patch.referralCode = generateReferralCode(displayName ?? d.displayName);
    if (!Array.isArray(d.favorites)) patch.favorites = [];
    if (!d.phone && d.phoneNumber) patch.phone = d.phoneNumber;
    if (extra.displayName?.trim() && d.displayName !== extra.displayName.trim())
      patch.displayName = extra.displayName.trim();
    if (extra.phone?.trim() && d.phone !== extra.phone.trim())
      patch.phone = extra.phone.trim();
    if (!d.email && user.email) patch.email = user.email;

    if (Object.keys(patch).length)
      t.set(ref, { ...patch, updatedAt: serverTimestamp() }, { merge: true });
  });
}

export function subscribeUserProfile(
  uid: string,
  onData: (profile: UserProfile | null) => void,
  onError: (error: unknown) => void,
): Unsubscribe {
  return onSnapshot(userRef(uid), (snap) => onData(toProfile(snap)), onError);
}

/** Only fields a customer may change directly. */
export async function updateUserProfile(
  uid: string,
  patch: Partial<Pick<UserProfile, "displayName" | "phone" | "address">>,
) {
  await setDoc(
    userRef(uid),
    { ...patch, updatedAt: serverTimestamp() },
    { merge: true },
  );
}

export async function setFavorite(
  uid: string,
  providerId: string,
  saved: boolean,
) {
  await setDoc(
    userRef(uid),
    {
      favorites: saved ? arrayUnion(providerId) : arrayRemove(providerId),
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}
