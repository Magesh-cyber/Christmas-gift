import type { DemoPreset, ElfName, VibeOption } from "@/types/workshop";

export const DEMO_PRESETS: DemoPreset[] = [
  {
    id: "cs-student",
    label: "Broke CS Student ($25)",
    recipient: "Broke CS Student",
    budget: 25,
    interests: ["mechanical keyboards", "late-night ramen", "debugging at 3 AM"],
    vibe: "Balanced",
  },
  {
    id: "coffee-aunt",
    label: "Coffee-Obsessed Aunt ($60)",
    recipient: "Coffee-Obsessed Aunt",
    budget: 60,
    interests: ["pour-over coffee", "murder mystery podcasts", "indoor plants"],
    vibe: "No Clutter",
  },
  {
    id: "gym-bro",
    label: "Gym Bro Secret Santa ($35)",
    recipient: "Gym Bro Secret Santa",
    budget: 35,
    interests: ["protein shakes", "creatine", "lifting straps", "anime"],
    vibe: "Maximum Chaos",
  },
];

export const BUDGET_PILLS = [15, 30, 50, 100, 250] as const;

export const VIBE_OPTIONS: {
  value: VibeOption;
  label: string;
  description: string;
}[] = [
  {
    value: "Balanced",
    label: "Balanced",
    description: "Thoughtful mix of utility & delight",
  },
  {
    value: "Last-Minute Delivery",
    label: "Last-Minute Delivery",
    description: "Fast shipping, digital, or local pickup",
  },
  {
    value: "No Clutter",
    label: "No Clutter",
    description: "Consumables, compact gear, or experiences",
  },
  {
    value: "Maximum Chaos",
    label: "Maximum Chaos",
    description: "Bold, funny, unexpected picks",
  },
];

export const QUICK_OBJECTIONS = [
  "Too boring",
  "Already owns this",
  "Make it funnier",
] as const;

export interface ElfProfile {
  name: ElfName;
  title: string;
  tagline: string;
  initials: string;
  badgeBg: string;
  badgeText: string;
  cardBorder: string;
  cardBg: string;
  pillBg: string;
  pillText: string;
  accentRing: string;
}

export const ELF_PROFILES: Record<ElfName, ElfProfile> = {
  Barnaby: {
    name: "Barnaby",
    title: "Practical Elf",
    tagline: "Built to last, smart everyday value",
    initials: "B",
    badgeBg: "bg-emerald-700",
    badgeText: "text-emerald-50",
    cardBorder: "border-emerald-700/25",
    cardBg: "bg-emerald-50/70",
    pillBg: "bg-emerald-100",
    pillText: "text-emerald-900",
    accentRing: "ring-emerald-700/20",
  },
  Clara: {
    name: "Clara",
    title: "Sentimental Elf",
    tagline: "Warmth, nostalgia & personal touches",
    initials: "C",
    badgeBg: "bg-[#B91C1C]",
    badgeText: "text-rose-50",
    cardBorder: "border-rose-700/25",
    cardBg: "bg-rose-50/75",
    pillBg: "bg-rose-100",
    pillText: "text-rose-900",
    accentRing: "ring-rose-700/20",
  },
  Pip: {
    name: "Pip",
    title: "Chaotic Elf",
    tagline: "Wild, funny ideas that still fit",
    initials: "P",
    badgeBg: "bg-purple-700",
    badgeText: "text-amber-200",
    cardBorder: "border-purple-700/25",
    cardBg: "bg-purple-50/70",
    pillBg: "bg-amber-100",
    pillText: "text-purple-950",
    accentRing: "ring-amber-500/30",
  },
};
