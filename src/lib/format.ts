import { Brand } from "@/constants/brand";

/** ₦12,500 (whole naira; services are priced without kobo). */
export function formatMoney(value: number) {
  const abs = Math.floor(Math.abs(value)).toLocaleString("en-NG");
  return `${value < 0 ? "-" : ""}${Brand.currency}${abs}`;
}

/** 1.2M / 45K style shorthand. */
export function compactMoney(value: number) {
  const abs = Math.abs(value);
  const fmt = (n: number, s: string) => `${Brand.currency}${n.toFixed(1).replace(/\.0$/, "")}${s}`;
  if (abs >= 1_000_000) return fmt(value / 1_000_000, "M");
  if (abs >= 1_000) return fmt(value / 1_000, "K");
  return `${Brand.currency}${Math.round(value)}`;
}

export function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export function greeting(now = new Date()) {
  const h = now.getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

const DAY = 86_400_000;
const startOfDay = (t: number) => {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

/** "Tomorrow", "Today" or "Wed, 18 Nov". */
export function dayLabel(ts: number, now = Date.now()) {
  const diff = Math.round((startOfDay(ts) - startOfDay(now)) / DAY);
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  return new Date(ts).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}

/** "Wed, 18 Nov 2026" */
export function longDate(ts: number) {
  return new Date(ts).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

export function timeAgo(ts: number, now = Date.now()) {
  const s = Math.max(0, Math.round((now - ts) / 1000));
  if (s < 60) return "Just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.round(h / 24);
  if (d === 1) return "Yesterday";
  if (d < 7) return `${d} days ago`;
  return new Date(ts).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}
