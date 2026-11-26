import { IconName } from "./services";

export type NotificationType = "Bookings" | "Offers" | "Account";

export type AppNotification = {
  id: string;
  title: string;
  desc: string;
  detail: string;
  icon: IconName;
  type: NotificationType;
  ts: number;
  unread: boolean;
  action?: { label: string; route: string };
};

/** Fields written to Firestore (id comes from the document). */
export type NewNotification = Omit<AppNotification, "id" | "ts" | "unread">;

export const welcomeNotifications = (firstName?: string): NewNotification[] => [
  {
    title: firstName ? `Welcome to Fixora, ${firstName}` : "Welcome to Fixora",
    desc: "Find and book trusted home service pros in minutes.",
    detail:
      "Browse electricians, plumbers, cleaners, painters, AC technicians and more. Pick a pro, choose a time that suits you and book in a few taps.",
    icon: "sparkles",
    type: "Account",
    action: { label: "Find a pro", route: "/(tabs)/explore" },
  },
  {
    title: "20% off your first booking",
    desc: "Use code FIRST20 at checkout.",
    detail:
      "Enter FIRST20 on the review step of your first booking to get 20% off the service cost (up to ₦5,000). The code works once per account.",
    icon: "pricetag",
    type: "Offers",
    action: { label: "Start booking", route: "/(tabs)/explore" },
  },
];
