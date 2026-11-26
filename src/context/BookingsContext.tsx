import { auth } from "@/config/firebase";
import { AppNotification } from "@/data/notifications";
import * as svc from "@/services/bookings";
import type { Booking, NewBooking, PaymentMethod, Result } from "@/services/bookings";
import { setFavorite } from "@/services/users";
import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Alert } from "react-native";
import { useAuth } from "./PageContext";

export type { Booking, NewBooking, PaymentMethod, Result };

type BookingsContextType = {
  bookings: Booking[];
  notifications: AppNotification[];
  favorites: string[];
  isFavorite: (providerId: string) => boolean;
  toggleFavorite: (providerId: string) => void;
  createBooking: (input: NewBooking) => Promise<Result>;
  cancelBooking: (id: string) => Promise<Result>;
  completeBooking: (id: string) => Promise<Result>;
  rateBooking: (id: string, rating: number, review: string) => Promise<Result>;
  markNotificationRead: (id: string) => void;
  markAllRead: () => void;
  getBooking: (id?: string) => Booking | undefined;
};

const BookingsContext = createContext<BookingsContextType | undefined>(undefined);

const NOT_SIGNED_IN: Result = { ok: false, error: "Please sign in again to continue." };

/**
 * Everything here is Firestore-backed: bookings and notifications are live subscriptions on the
 * signed-in user's subcollections, and saved pros live on the users/{uid} profile.
 */
export function BookingsProvider({ children }: { children: ReactNode }) {
  const { uid, user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  // bookings we just created, so the confirmation screen can show before the listener delivers them
  const recent = useRef(new Map<string, Booking>());
  const syncAlerted = useRef(false);

  useEffect(() => {
    setBookings([]);
    setNotifications([]);
    recent.current.clear();
    if (!uid) return;

    const onError = (label: string) => (error: unknown) => {
      if (!auth.currentUser) return; // signing out
      console.error(`[bookings] ${label} subscription failed`, error);
      if (!syncAlerted.current) {
        syncAlerted.current = true;
        Alert.alert("Sync problem", "We couldn't load some of your data. Check your connection and reopen the app.");
      }
    };

    const unsubs = [
      svc.subscribeBookings(uid, setBookings, onError("bookings")),
      svc.subscribeNotifications(uid, setNotifications, onError("notifications")),
    ];
    return () => unsubs.forEach((u) => u());
  }, [uid]);

  const favorites = useMemo(() => user?.favorites ?? [], [user]);

  const act = useCallback(
    <A extends unknown[]>(fn: (uid: string, ...args: A) => Promise<Result>) =>
      async (...args: A): Promise<Result> => {
        if (!uid) return NOT_SIGNED_IN;
        const res = await fn(uid, ...args);
        if (res.ok && res.booking) recent.current.set(res.id, res.booking);
        return res;
      },
    [uid],
  );

  const unreadIds = notifications.filter((n) => n.unread).map((n) => n.id);

  const value: BookingsContextType = {
    bookings,
    notifications,
    favorites,
    isFavorite: (id) => favorites.includes(id),
    toggleFavorite: (id) => {
      if (!uid) return;
      setFavorite(uid, id, !favorites.includes(id)).catch((e) => {
        console.error("[bookings] couldn't save favourite", e);
        Alert.alert("Couldn't save", "Your change wasn't saved. Please try again.");
      });
    },
    createBooking: act(svc.createBooking),
    cancelBooking: act(svc.cancelBooking),
    completeBooking: act(svc.completeBooking),
    rateBooking: act(svc.rateBooking),
    markNotificationRead: (id) => {
      if (uid) svc.markNotificationRead(uid, id).catch((e) => console.error("[bookings] mark read failed", e));
    },
    markAllRead: () => {
      if (uid) svc.markAllNotificationsRead(uid, unreadIds).catch((e) => console.error("[bookings] mark all failed", e));
    },
    getBooking: (id) => (id ? bookings.find((b) => b.id === id) ?? recent.current.get(id) : undefined),
  };

  return <BookingsContext.Provider value={value}>{children}</BookingsContext.Provider>;
}

export function useBookings() {
  const ctx = useContext(BookingsContext);
  if (!ctx) throw new Error("useBookings must be used inside a BookingsProvider");
  return ctx;
}
