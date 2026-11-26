import { Ionicons } from "@expo/vector-icons";
import { ComponentProps } from "react";

import { Brand } from "@/constants/brand";

export type IconName = ComponentProps<typeof Ionicons>["name"];

/* -------------------------------------------------------------------------- */
/* Categories                                                                  */
/* -------------------------------------------------------------------------- */

export type CategoryId =
  | "electrician"
  | "plumber"
  | "cleaning"
  | "painting"
  | "ac"
  | "carpentry"
  | "generator"
  | "pest"
  | "appliance"
  | "gardening"
  | "moving"
  | "security";

export type ServiceCategory = {
  id: CategoryId;
  label: string;
  /** Singular job title shown on provider cards. */
  title: string;
  icon: IconName;
  /** Icon colour and its soft background tint. */
  color: string;
  tint: string;
  blurb: string;
};

export const categories: ServiceCategory[] = [
  { id: "electrician", label: "Electrician", title: "Electrician", icon: "flash", color: "#E8A100", tint: "#FFF3D1", blurb: "Wiring, sockets, lighting and fault finding" },
  { id: "plumber", label: "Plumber", title: "Plumber", icon: "water", color: "#1F7AE0", tint: "#DCEBFF", blurb: "Leaks, blocked drains, taps and tanks" },
  { id: "cleaning", label: "Cleaning", title: "Cleaner", icon: "sparkles", color: "#0FA3A3", tint: "#D6F5F2", blurb: "Home, deep and post-construction cleaning" },
  { id: "painting", label: "Painting", title: "Painter", icon: "color-palette", color: "#D6409F", tint: "#FFE0F2", blurb: "Interior and exterior painting, POP and finishing" },
  { id: "ac", label: "AC Technician", title: "AC Technician", icon: "snow", color: "#2F6BFF", tint: "#E1EAFF", blurb: "Installation, servicing, gas refill and repairs" },
  { id: "carpentry", label: "Carpentry", title: "Carpenter", icon: "hammer", color: "#A8642A", tint: "#F8E7D6", blurb: "Doors, wardrobes, shelves and furniture repair" },
  { id: "generator", label: "Generator Repair", title: "Generator Technician", icon: "battery-charging", color: "#E5484D", tint: "#FFE1E2", blurb: "Servicing and repairs for petrol and diesel gens" },
  { id: "pest", label: "Pest Control", title: "Pest Control Expert", icon: "bug", color: "#4F9D2D", tint: "#E3F4D8", blurb: "Fumigation for roaches, rodents, bedbugs and more" },
  { id: "appliance", label: "Appliance Repair", title: "Appliance Technician", icon: "construct", color: "#7A5AF8", tint: "#EAE3FF", blurb: "Fridges, washing machines, microwaves and TVs" },
  { id: "gardening", label: "Gardening", title: "Gardener", icon: "leaf", color: "#2E9E5B", tint: "#D9F3E3", blurb: "Lawn care, trimming and landscaping" },
  { id: "moving", label: "Moving", title: "Moving Helper", icon: "cube", color: "#F26B21", tint: "#FFE6D6", blurb: "Packing, loading and local moves" },
  { id: "security", label: "CCTV & Security", title: "Security Installer", icon: "videocam", color: "#475569", tint: "#E4E8EF", blurb: "CCTV, alarms, gate motors and electric fencing" },
];

export const categoryById = (id: string) => categories.find((c) => c.id === id);

/* -------------------------------------------------------------------------- */
/* Service menus (base prices in naira; each pro applies their own rate)       */
/* -------------------------------------------------------------------------- */

export type ServiceItem = { id: string; name: string; price: number; duration: string };

type Template = { name: string; price: number; duration: string };

const menu: Record<CategoryId, Template[]> = {
  electrician: [
    { name: "Fault finding & repair", price: 8000, duration: "1–2 hrs" },
    { name: "Socket / switch installation", price: 6000, duration: "1 hr" },
    { name: "Light fitting installation", price: 7500, duration: "1–2 hrs" },
    { name: "Distribution board check-up", price: 15000, duration: "2–3 hrs" },
    { name: "Full room rewiring", price: 55000, duration: "1 day" },
  ],
  plumber: [
    { name: "Leak detection & repair", price: 9000, duration: "1–2 hrs" },
    { name: "Drain unblocking", price: 12000, duration: "1–2 hrs" },
    { name: "Tap / shower installation", price: 7000, duration: "1 hr" },
    { name: "Toilet repair or replacement", price: 14000, duration: "2 hrs" },
    { name: "Water tank & pump check", price: 18000, duration: "2–3 hrs" },
  ],
  cleaning: [
    { name: "Standard home cleaning", price: 20000, duration: "3–4 hrs" },
    { name: "Deep cleaning", price: 45000, duration: "5–6 hrs" },
    { name: "Post-construction cleaning", price: 85000, duration: "1 day" },
    { name: "Sofa & carpet cleaning", price: 25000, duration: "2–3 hrs" },
    { name: "Move-in / move-out cleaning", price: 55000, duration: "5 hrs" },
  ],
  painting: [
    { name: "Single room (walls)", price: 45000, duration: "1–2 days" },
    { name: "Living room & dining", price: 85000, duration: "2–3 days" },
    { name: "Exterior walls & fence", price: 150000, duration: "3–5 days" },
    { name: "POP ceiling finishing", price: 65000, duration: "2 days" },
    { name: "Touch-up & crack repair", price: 18000, duration: "half day" },
  ],
  ac: [
    { name: "AC servicing (per unit)", price: 12000, duration: "1 hr" },
    { name: "Gas refill (per unit)", price: 25000, duration: "1–2 hrs" },
    { name: "Split unit installation", price: 40000, duration: "3 hrs" },
    { name: "Fault diagnosis & repair", price: 15000, duration: "1–2 hrs" },
    { name: "Deep clean (indoor + outdoor)", price: 20000, duration: "2 hrs" },
  ],
  carpentry: [
    { name: "Door repair or fitting", price: 15000, duration: "2 hrs" },
    { name: "Wardrobe / cabinet assembly", price: 25000, duration: "3–4 hrs" },
    { name: "Shelves & TV unit mounting", price: 12000, duration: "1–2 hrs" },
    { name: "Furniture repair", price: 10000, duration: "1–2 hrs" },
    { name: "Custom built-in wardrobe", price: 180000, duration: "3–5 days" },
  ],
  generator: [
    { name: "General servicing", price: 15000, duration: "1–2 hrs" },
    { name: "Carburettor cleaning", price: 12000, duration: "1–2 hrs" },
    { name: "Fault diagnosis", price: 8000, duration: "1 hr" },
    { name: "AVR / coil replacement", price: 35000, duration: "2–3 hrs" },
    { name: "Full overhaul", price: 90000, duration: "1–2 days" },
  ],
  pest: [
    { name: "Cockroach & ant treatment", price: 25000, duration: "2 hrs" },
    { name: "Bedbug treatment", price: 40000, duration: "3 hrs" },
    { name: "Rodent control", price: 30000, duration: "2 hrs" },
    { name: "Termite treatment", price: 65000, duration: "4 hrs" },
    { name: "Whole-home fumigation", price: 80000, duration: "4–5 hrs" },
  ],
  appliance: [
    { name: "Fridge / freezer repair", price: 15000, duration: "1–2 hrs" },
    { name: "Washing machine repair", price: 15000, duration: "1–2 hrs" },
    { name: "Microwave & oven repair", price: 10000, duration: "1 hr" },
    { name: "TV diagnosis & repair", price: 12000, duration: "1–2 hrs" },
    { name: "Water dispenser servicing", price: 9000, duration: "1 hr" },
  ],
  gardening: [
    { name: "Lawn mowing & edging", price: 12000, duration: "2 hrs" },
    { name: "Hedge & tree trimming", price: 18000, duration: "2–3 hrs" },
    { name: "Garden clean-up", price: 22000, duration: "3 hrs" },
    { name: "Planting & landscaping", price: 60000, duration: "1 day" },
    { name: "Monthly garden care", price: 35000, duration: "recurring" },
  ],
  moving: [
    { name: "Packing help (2 movers)", price: 25000, duration: "3 hrs" },
    { name: "Studio / 1-bed move", price: 60000, duration: "half day" },
    { name: "2–3 bed move", price: 120000, duration: "1 day" },
    { name: "Furniture dismantling", price: 15000, duration: "2 hrs" },
    { name: "Loading / offloading only", price: 20000, duration: "2 hrs" },
  ],
  security: [
    { name: "CCTV camera installation (per camera)", price: 18000, duration: "1–2 hrs" },
    { name: "4-camera CCTV package", price: 120000, duration: "half day" },
    { name: "Gate motor repair", price: 25000, duration: "2 hrs" },
    { name: "Electric fence repair", price: 30000, duration: "2–3 hrs" },
    { name: "Alarm system setup", price: 55000, duration: "3 hrs" },
  ],
};

const roundTo500 = (n: number) => Math.round(n / 500) * 500;

export function servicesFor(categoryId: CategoryId, rate: number): ServiceItem[] {
  return menu[categoryId].map((t, i) => ({
    id: `${categoryId}-${i}`,
    name: t.name,
    duration: t.duration,
    price: Math.max(500, roundTo500(t.price * rate)),
  }));
}

/* -------------------------------------------------------------------------- */
/* Providers                                                                   */
/* -------------------------------------------------------------------------- */

export type Provider = {
  id: string;
  name: string;
  categoryId: CategoryId;
  area: string;
  rating: number;
  reviewCount: number;
  jobs: number;
  years: number;
  verified: boolean;
  /** Typical reply time shown on the profile. */
  responds: string;
  /** Days of the week the pro does not take bookings (0 = Sunday). */
  closedDays: number[];
  about: string;
  /** Multiplier applied to the category's base price menu. */
  rate: number;
  services: ServiceItem[];
};

type Seed = Omit<Provider, "services">;

const seeds: Seed[] = [
  { id: "p-emeka", name: "Emeka Okafor", categoryId: "electrician", area: "Ikeja", rating: 4.9, reviewCount: 214, jobs: 380, years: 9, verified: true, responds: "~10 min", closedDays: [0], rate: 1.1, about: "Certified electrician with nine years on residential and small-office jobs. Neat conduit work, honest quotes, and I clean up before I leave." },
  { id: "p-sparkhub", name: "SparkHub Electricals", categoryId: "electrician", area: "Lekki", rating: 4.7, reviewCount: 142, jobs: 260, years: 6, verified: true, responds: "~20 min", closedDays: [0], rate: 1.0, about: "A small team handling inverter wiring, DB upgrades and lighting installs across Lekki and Victoria Island." },
  { id: "p-bayo", name: "Bayo Adeleke", categoryId: "plumber", area: "Yaba", rating: 4.8, reviewCount: 189, jobs: 340, years: 11, verified: true, responds: "~15 min", closedDays: [0], rate: 1.05, about: "Eleven years fixing leaks, drains and bathroom fittings. I bring my own parts so you don't wait on a second trip." },
  { id: "p-aquafix", name: "AquaFix Plumbing", categoryId: "plumber", area: "Surulere", rating: 4.6, reviewCount: 97, jobs: 175, years: 5, verified: true, responds: "~30 min", closedDays: [0], rate: 0.9, about: "Affordable plumbing for apartments and family homes, with same-day slots for emergencies." },
  { id: "p-sparkle", name: "SparkleNest Cleaning", categoryId: "cleaning", area: "Victoria Island", rating: 4.9, reviewCount: 305, jobs: 620, years: 7, verified: true, responds: "~5 min", closedDays: [], rate: 1.15, about: "Trained, uniformed cleaners with their own supplies. Deep cleans, move-in cleans and regular home upkeep." },
  { id: "p-ngozi", name: "Ngozi Eze", categoryId: "cleaning", area: "Ikoyi", rating: 4.8, reviewCount: 121, jobs: 210, years: 4, verified: true, responds: "~15 min", closedDays: [0], rate: 1.0, about: "Detail-focused home cleaner. Kitchens, bathrooms and windows are my specialty." },
  { id: "p-colorcraft", name: "ColorCraft Painters", categoryId: "painting", area: "Ajah", rating: 4.8, reviewCount: 156, jobs: 190, years: 10, verified: true, responds: "~25 min", closedDays: [0], rate: 1.1, about: "Interior and exterior painting with proper surface prep. Free colour advice and a tidy finish." },
  { id: "p-sola", name: "Sola Martins", categoryId: "painting", area: "Gbagada", rating: 4.5, reviewCount: 64, jobs: 98, years: 5, verified: false, responds: "~1 hr", closedDays: [0], rate: 0.85, about: "Budget-friendly painter for rooms, fences and touch-ups. POP finishing available." },
  { id: "p-coolbreeze", name: "CoolBreeze AC Services", categoryId: "ac", area: "Lekki", rating: 4.9, reviewCount: 268, jobs: 540, years: 8, verified: true, responds: "~10 min", closedDays: [], rate: 1.1, about: "Installation, servicing and gas refills for all major brands. Warranty on every repair." },
  { id: "p-ife", name: "Ifeanyi Chukwu", categoryId: "ac", area: "Maryland", rating: 4.6, reviewCount: 88, jobs: 150, years: 6, verified: true, responds: "~20 min", closedDays: [0], rate: 0.95, about: "AC technician for split and window units. Honest diagnosis before any parts are replaced." },
  { id: "p-tosin", name: "Tosin Woodworks", categoryId: "carpentry", area: "Magodo", rating: 4.7, reviewCount: 73, jobs: 120, years: 12, verified: true, responds: "~30 min", closedDays: [0], rate: 1.0, about: "Wardrobes, kitchen cabinets and doors built or repaired with solid materials and clean joinery." },
  { id: "p-powerfix", name: "PowerFix Gen Care", categoryId: "generator", area: "Ikorodu", rating: 4.7, reviewCount: 110, jobs: 230, years: 9, verified: true, responds: "~20 min", closedDays: [0], rate: 1.0, about: "Petrol and diesel generator specialists: servicing, carburettor work, AVR and coil replacement." },
  { id: "p-guardpest", name: "GuardPest Control", categoryId: "pest", area: "Festac", rating: 4.8, reviewCount: 132, jobs: 280, years: 7, verified: true, responds: "~15 min", closedDays: [0], rate: 1.0, about: "Safe, licensed fumigation for homes and offices. Odourless treatments with a 30-day follow-up." },
  { id: "p-kunle", name: "Kunle Appliances", categoryId: "appliance", area: "Oshodi", rating: 4.6, reviewCount: 91, jobs: 165, years: 8, verified: true, responds: "~25 min", closedDays: [0], rate: 0.95, about: "Fridges, washing machines and microwaves repaired at your home, usually in a single visit." },
  { id: "p-greenleaf", name: "GreenLeaf Gardens", categoryId: "gardening", area: "Banana Island", rating: 4.8, reviewCount: 58, jobs: 90, years: 6, verified: true, responds: "~40 min", closedDays: [0], rate: 1.15, about: "Lawn care, hedging and full landscaping for private homes and estates." },
  { id: "p-movepro", name: "MovePro Lagos", categoryId: "moving", area: "Ikeja", rating: 4.5, reviewCount: 102, jobs: 175, years: 5, verified: true, responds: "~30 min", closedDays: [], rate: 1.0, about: "Careful packers and loaders. We wrap furniture, protect floors and arrive on time." },
  { id: "p-securenet", name: "SecureNet Installers", categoryId: "security", area: "Lekki", rating: 4.9, reviewCount: 145, jobs: 210, years: 8, verified: true, responds: "~15 min", closedDays: [0], rate: 1.1, about: "CCTV, gate motors, alarms and electric fencing, installed neatly with a clear walkthrough." },
];

export const providers: Provider[] = seeds.map((s) => ({
  ...s,
  services: servicesFor(s.categoryId, s.rate),
}));

export const providerById = (id?: string) => providers.find((p) => p.id === id);
export const providersIn = (categoryId: string) => providers.filter((p) => p.categoryId === categoryId);
export const startingPrice = (p: Provider) => Math.min(...p.services.map((s) => s.price));

/* -------------------------------------------------------------------------- */
/* Sample reviews                                                              */
/* -------------------------------------------------------------------------- */

export type Review = { name: string; rating: number; text: string; when: string };

const reviewPool: Review[] = [
  { name: "Adaeze N.", rating: 5, text: "Arrived on time, explained the problem clearly and finished faster than expected.", when: "2 weeks ago" },
  { name: "Tobi A.", rating: 5, text: "Very professional and the price matched the quote. Will book again.", when: "1 month ago" },
  { name: "Chiamaka O.", rating: 4, text: "Good work overall. Slight delay getting started but the result is great.", when: "1 month ago" },
  { name: "Musa I.", rating: 5, text: "Neat, careful and respectful of my home. Highly recommend.", when: "2 months ago" },
  { name: "Funke B.", rating: 5, text: "Fixed in one visit what two others couldn't. Brilliant.", when: "3 months ago" },
];

export function reviewsFor(providerId: string): Review[] {
  const start = providerId.length % reviewPool.length;
  return [0, 1, 2].map((i) => reviewPool[(start + i) % reviewPool.length]);
}

/* -------------------------------------------------------------------------- */
/* Scheduling & pricing                                                        */
/* -------------------------------------------------------------------------- */

export const timeSlots = ["08:00 AM", "10:00 AM", "12:00 PM", "02:00 PM", "04:00 PM"] as const;

export type PromoResult = { ok: true; code: string; amount: number; label: string } | { ok: false; error: string };

export const PROMO_CODE = "FIRST20";
const PROMO_CAP = 5000;

export function applyPromo(rawCode: string, subtotal: number, isFirstBooking: boolean): PromoResult {
  const code = rawCode.trim().toUpperCase();
  if (!code) return { ok: false, error: "Enter a promo code." };
  if (code !== PROMO_CODE) return { ok: false, error: "That code isn't valid." };
  if (!isFirstBooking) return { ok: false, error: `${PROMO_CODE} is only valid on your first booking.` };
  const amount = Math.min(PROMO_CAP, Math.round(subtotal * 0.2));
  return { ok: true, code, amount, label: "20% off your first booking" };
}

export function priceBooking(subtotal: number, discount = 0) {
  const serviceFee = subtotal > 0 ? Brand.serviceFee : 0;
  return { subtotal, serviceFee, discount, total: Math.max(0, subtotal + serviceFee - discount) };
}

/** The next `count` calendar days starting tomorrow (same-day bookings are not offered). */
export function upcomingDays(count = 10, from = new Date()) {
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(from);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + i + 1);
    return d;
  });
}

export const dateKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Parses a yyyy-mm-dd key and a "02:00 PM" slot into a local timestamp. */
export function slotTimestamp(key: string, slot: string) {
  const [y, m, d] = key.split("-").map(Number);
  const match = /^(\d{1,2}):(\d{2}) (AM|PM)$/.exec(slot);
  let h = match ? Number(match[1]) % 12 : 8;
  if (match?.[3] === "PM") h += 12;
  return new Date(y, m - 1, d, h, match ? Number(match[2]) : 0).getTime();
}

/* -------------------------------------------------------------------------- */
/* Search & sort                                                               */
/* -------------------------------------------------------------------------- */

export type SortKey = "rating" | "price" | "jobs";

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "rating", label: "Top rated" },
  { value: "price", label: "Lowest price" },
  { value: "jobs", label: "Most jobs" },
];

export function sortProviders(list: Provider[], key: SortKey): Provider[] {
  const copy = [...list];
  if (key === "price") return copy.sort((a, b) => startingPrice(a) - startingPrice(b));
  if (key === "jobs") return copy.sort((a, b) => b.jobs - a.jobs);
  return copy.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
}

/** Matches provider name, trade, area and any service on their menu. */
export function matchesQuery(p: Provider, rawQuery: string) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const cat = categoryById(p.categoryId);
  const haystack = [p.name, p.area, cat?.label, cat?.title, ...p.services.map((s) => s.name)].join(" ").toLowerCase();
  return q.split(/\s+/).every((word) => haystack.includes(word));
}
