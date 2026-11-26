export type Slide = {
  id: string;
  kind: "find" | "book" | "relax";
  eyebrow: string;
  title: string;
  description: string;
};

export const onboardingData: Slide[] = [
  {
    id: "1",
    kind: "find",
    eyebrow: "FIND",
    title: "Every home pro, one search away",
    description: "Electricians, plumbers, cleaners, painters, AC technicians and more. Compare ratings, prices and experience before you choose.",
  },
  {
    id: "2",
    kind: "book",
    eyebrow: "BOOK",
    title: "Pick a time that suits you",
    description: "Choose the services you need, select a day and time slot, and confirm in a few taps. No phone tag, no waiting around.",
  },
  {
    id: "3",
    kind: "relax",
    eyebrow: "RELAX",
    title: "Get it done, then rate the pro",
    description: "Track every booking in one place, confirm when the job is finished, and leave a review to help other homeowners.",
  },
];
