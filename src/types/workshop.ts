export type ElfName = "Barnaby" | "Clara" | "Pip";

export type VibeOption =
  | "Balanced"
  | "Last-Minute Delivery"
  | "No Clutter"
  | "Maximum Chaos";

export type WorkshopBribe =
  | "pip_espresso"
  | "barnaby_calculator"
  | "clara_cocoa";

export interface DebateMessage {
  speaker: ElfName;
  pitch_item: string;
  estimated_price: number;
  dialogue: string;
}

export interface SantaVerdict {
  winning_gift: string;
  estimated_price: number;
  winning_elf: ElfName;
  reasoning: string;
  search_query: string;
}

export interface DeliberationResponse {
  debate_messages: DebateMessage[];
  santa_verdict: SantaVerdict;
}

export interface DeliberateRequest {
  recipient: string;
  interests: string[];
  budget: number;
  vibe: VibeOption;
  objectionReason?: string;
  previousGift?: string;
  bribe?: WorkshopBribe | null;
}

export interface SavedGift {
  id: string;
  recipient: string;
  winning_gift: string;
  estimated_price: number;
  winning_elf: ElfName;
  search_query: string;
  savedAt: string;
}

export interface DemoPreset {
  id: string;
  label: string;
  recipient: string;
  budget: number;
  interests: string[];
  vibe: VibeOption;
}
