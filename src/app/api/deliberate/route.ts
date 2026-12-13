import { GoogleGenAI, Type, type Schema } from "@google/genai";
import { NextResponse } from "next/server";
import type {
  DeliberationResponse,
  ElfName,
  VibeOption,
  WorkshopBribe,
} from "@/types/workshop";

const ALLOWED_VIBES: VibeOption[] = [
  "Balanced",
  "Last-Minute Delivery",
  "No Clutter",
  "Maximum Chaos",
];

const ELF_NAMES: ElfName[] = ["Barnaby", "Clara", "Pip"];

const MODEL_CANDIDATES = [
  "gemini-3.5-flash-lite",
  "gemini-3.8-flash",
  "gemini-3.6-flash",
  "gemini-3.5-flash",
] as const;

interface ParsedApiError {
  code?: number;
  statusText?: string;
  message: string;
}

function parseGeminiError(error: unknown): ParsedApiError {
  const rawMessage =
    error instanceof Error
      ? error.message
      : "Unexpected error consulting the North Pole workshop.";

  const explicitCode =
    typeof (error as { status?: unknown })?.status === "number"
      ? (error as { status: number }).status
      : typeof (error as { code?: unknown })?.code === "number"
        ? (error as { code: number }).code
        : undefined;

  try {
    const jsonStart = rawMessage.indexOf("{");
    if (jsonStart !== -1) {
      const parsed = JSON.parse(rawMessage.slice(jsonStart)) as {
        error?: { code?: number; message?: string; status?: string };
      };
      if (parsed?.error) {
        return {
          code: parsed.error.code ?? explicitCode,
          statusText: parsed.error.status,
          message: parsed.error.message || rawMessage,
        };
      }
    }
  } catch {
    // Keep rawMessage when error payload is plain text.
  }

  return { code: explicitCode, message: rawMessage };
}

function isTransientError(info: ParsedApiError): boolean {
  if (info.code === 429 || info.code === 500 || info.code === 503 || info.code === 504) {
    return true;
  }
  const combined = `${info.statusText ?? ""} ${info.message}`.toLowerCase();
  return (
    combined.includes("unavailable") ||
    combined.includes("resource_exhausted") ||
    combined.includes("high demand") ||
    combined.includes("overloaded") ||
    combined.includes("try again later") ||
    combined.includes("rate limit") ||
    combined.includes("timeout")
  );
}

function isModelUnavailableError(info: ParsedApiError): boolean {
  if (info.code === 404) return true;
  const combined = `${info.statusText ?? ""} ${info.message}`.toLowerCase();
  return (
    combined.includes("not_found") ||
    combined.includes("is not found") ||
    combined.includes("no longer available") ||
    combined.includes("deprecated") ||
    combined.includes("is not supported")
  );
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function generateWithResilience(
  ai: GoogleGenAI,
  contents: string,
) {
  let lastTransientError: unknown;
  let lastError: unknown;

  for (let i = 0; i < MODEL_CANDIDATES.length; i++) {
    const model = MODEL_CANDIDATES[i];
    // Retry the primary model briefly on 503/429 demand spikes before trying newer Flash fallbacks.
    const maxAttempts = i === 0 ? 3 : 1;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await ai.models.generateContent({
          model,
          contents,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            responseMimeType: "application/json",
            responseSchema: DELIBERATION_SCHEMA,
            temperature: 0.9,
          },
        });
      } catch (err) {
        lastError = err;
        const info = parseGeminiError(err);

        if (isModelUnavailableError(info)) {
          break;
        }

        if (isTransientError(info)) {
          lastTransientError = err;
          if (attempt < maxAttempts) {
            await sleep(700 * attempt);
            continue;
          }
          break;
        }

        throw err;
      }
    }
  }

  throw lastTransientError ?? lastError;
}

const BRIBE_INSTRUCTIONS: Record<WorkshopBribe, string> = {
  pip_espresso:
    "WORKSHOP BRIBE ACTIVE — DOUBLE ESPRESSO FOR PIP: Someone just handed Pip a double espresso! Pip is vibrating with chaotic energy—have Pip steal focus with extra unhinged, hilarious, hyper-specific pitches (still fitting the recipient's hobbies and <= budget), while Barnaby & Clara frantically try to keep up.",
  barnaby_calculator:
    "WORKSHOP BRIBE ACTIVE — CALCULATOR FOR BARNABY: Someone handed Barnaby a fresh solar calculator! Barnaby is in peak spreadsheet mode—enforce ruthless cost-per-use math, build durability, and practical value, calling out any flimsy fluff.",
  clara_cocoa:
    "WORKSHOP BRIBE ACTIVE — WARM COCOA FOR CLARA: Someone poured Clara a mug of warm peppermint cocoa! Clara is glowing with holiday nostalgia—prioritize emotional meaning, personal ritual, and deeply heartfelt touches.",
};

const DELIBERATION_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    debate_messages: {
      type: Type.ARRAY,
      description:
        "Exactly 6 sequential debate messages (2 turns each for Barnaby, Clara, and Pip) where they pitch gifts and roast each other's ideas.",
      minItems: "6",
      maxItems: "6",
      items: {
        type: Type.OBJECT,
        properties: {
          speaker: {
            type: Type.STRING,
            enum: ELF_NAMES,
            description: "The elf speaking in this turn.",
          },
          pitch_item: {
            type: Type.STRING,
            description:
              "Specific, concrete gift idea (or combo) pitched by this elf.",
          },
          estimated_price: {
            type: Type.NUMBER,
            description:
              "Estimated USD price of this elf's pitch, strictly <= budget.",
          },
          dialogue: {
            type: Type.STRING,
            description:
              "Funny, character-voiced 1-3 sentence argument roasting the other elves' ideas and defending this pitch.",
          },
        },
        required: ["speaker", "pitch_item", "estimated_price", "dialogue"],
      },
    },
    santa_verdict: {
      type: Type.OBJECT,
      properties: {
        winning_gift: {
          type: Type.STRING,
          description:
            "Santa's single winning gift or clever combo, strictly within budget.",
        },
        estimated_price: {
          type: Type.NUMBER,
          description: "Estimated total USD price, strictly <= budget.",
        },
        winning_elf: {
          type: Type.STRING,
          enum: ELF_NAMES,
          description: "Which elf won the argument.",
        },
        reasoning: {
          type: Type.STRING,
          description:
            "2 warm, witty sentences from Santa explaining why this pick beats the others.",
        },
        search_query: {
          type: Type.STRING,
          description:
            "Clean, concise Amazon product search query string (brand/product keywords, no quotes or filler words) to surface the closest real match on Amazon.",
        },
      },
      required: [
        "winning_gift",
        "estimated_price",
        "winning_elf",
        "reasoning",
        "search_query",
      ],
    },
  },
  required: ["debate_messages", "santa_verdict"],
};

const SYSTEM_INSTRUCTION = `You are the showrunner of "Santa's Workshop Gift Finder" at the North Pole.
Simulate a lively, sharp, hilarious 6-message debate between three distinct elves over holiday gift ideas that strictly fit the recipient's interests, respect the requested vibe/constraint, and stay strictly at or below the exact USD budget.

Meet the 3 Elves:
1. Barnaby (Practical Elf): Obsessed with utility, build durability, ergonomics, and cost-per-use. Immediately calls out fragile, gimmicky, or overpriced nonsense.
2. Clara (Sentimental Elf): Obsessed with emotional resonance, nostalgia, ritual, and personal touches. Thinks Barnaby has the soul of an Excel spreadsheet.
3. Pip (Chaotic Elf): Pitches unhinged, weirdly specific, genuinely hilarious gifts that technically nail the brief and budget, derailing Barnaby and Clara while making weirdly good points.

Debate Rules:
- Produce EXACTLY 6 messages in debate_messages (2 turns per elf, alternating back-and-forth).
- Elves MUST directly reply to and roast each other by name across the 6 turns (reference specific details of what the previous elf just pitched!).
- Every pitch_item must be a real, buyable item (or clever combo) tailored specifically to the recipient's interests and vibe, with an accurate estimated_price strictly <= budget.
- Respect the Vibe/Constraint:
  - "Balanced": Smart harmony of practicality, charm, and fun.
  - "Last-Minute Delivery": Focus on next-day shippable, digital, printable, or easy-pickup gifts.
  - "No Clutter": Focus on consumables, compact upgrades, subscriptions, or zero-footprint experiences.
  - "Maximum Chaos": Lean delightfully bold, theatrical, and funny without becoming unusable trash.

Santa's Verdict Rules:
- Santa moderates the chaos and selects ONE winning_gift (or a clever bundle) whose estimated_price is strictly <= budget.
- Name the winning_elf (Barnaby, Clara, or Pip) whose argument or refined pitch won the day.
- Write warm, witty, 2-sentence reasoning explaining why it beats the other elves' ideas.
- Provide a clean, shoppable search_query string (specific product keywords and specs, e.g. "Fellow Stagg Pour Over Kettle Matte Black" or "Anker 65W USB C Charger") so searching on Amazon returns the closest real product listings immediately.

Veto / Rejection Handling:
- If an objectionReason is provided, the user just vetoed the workshop's previous pick! Have the elves visibly panic in turn 1, address the exact objectionReason, avoid repeating the vetoed gift, and pitch completely fresh ideas.`;

function normalizeInterests(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw
      .map((item) => String(item).trim())
      .filter((item) => item.length > 0)
      .slice(0, 12);
  }
  if (typeof raw === "string") {
    return raw
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item.length > 0)
      .slice(0, 12);
  }
  return [];
}

function isElfName(value: unknown): value is ElfName {
  return value === "Barnaby" || value === "Clara" || value === "Pip";
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    return NextResponse.json(
      {
        error:
          "GEMINI_API_KEY is missing. Add your Gemini API key to .env.local (see .env.example) and restart the server.",
      },
      { status: 503 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  const recipient =
    typeof body.recipient === "string" ? body.recipient.trim() : "";
  const interests = normalizeInterests(body.interests);
  const budget = Number(body.budget);
  const vibe: VibeOption = ALLOWED_VIBES.includes(body.vibe as VibeOption)
    ? (body.vibe as VibeOption)
    : "Balanced";
  const objectionReason =
    typeof body.objectionReason === "string"
      ? body.objectionReason.trim()
      : "";
  const previousGift =
    typeof body.previousGift === "string" ? body.previousGift.trim() : "";
  const bribe: WorkshopBribe | null =
    body.bribe === "pip_espresso" ||
    body.bribe === "barnaby_calculator" ||
    body.bribe === "clara_cocoa"
      ? body.bribe
      : null;

  if (!recipient) {
    return NextResponse.json(
      { error: "Please enter a recipient name or role." },
      { status: 400 },
    );
  }
  if (interests.length === 0) {
    return NextResponse.json(
      { error: "Please provide at least one interest or hobby." },
      { status: 400 },
    );
  }
  if (!Number.isFinite(budget) || budget < 1 || budget > 10000) {
    return NextResponse.json(
      { error: "Please enter a valid budget between $1 and $10,000." },
      { status: 400 },
    );
  }

  const userPromptParts = [
    `Recipient: ${recipient}`,
    `Interests & Hobbies: ${interests.join(", ")}`,
    `Strict Maximum Budget: $${budget} USD`,
    `Workshop Vibe / Constraint: ${vibe}`,
  ];

  if (bribe) {
    userPromptParts.push(
      BRIBE_INSTRUCTIONS[bribe],
      previousGift
        ? `Do not repeat the earlier recommendation ("${previousGift}"); pitch fresh ideas influenced by this workshop bribe.`
        : "Pitch fresh ideas heavily shaped by this workshop bribe.",
    );
  }

  if (objectionReason) {
    userPromptParts.push(
      `URGENT VETO FROM USER: The user rejected the previous recommendation${previousGift ? ` ("${previousGift}")` : ""} with the objection: "${objectionReason}".`,
      "Have the elves panic about this rejection right away, ditch the old angle completely, and pitch brand-new ideas that directly solve this objection while staying within budget.",
    );
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await generateWithResilience(
      ai,
      userPromptParts.join("\n"),
    );

    const rawText = response.text?.trim();
    if (!rawText) {
      return NextResponse.json(
        { error: "The elves went strangely silent. Please try summoning them again." },
        { status: 502 },
      );
    }

    const parsed = JSON.parse(rawText) as Partial<DeliberationResponse>;

    if (
      !parsed ||
      !Array.isArray(parsed.debate_messages) ||
      parsed.debate_messages.length === 0 ||
      !parsed.santa_verdict
    ) {
      return NextResponse.json(
        { error: "Received an incomplete workshop transcript. Please try again." },
        { status: 502 },
      );
    }

    const sanitized: DeliberationResponse = {
      debate_messages: parsed.debate_messages.slice(0, 6).map((msg, idx) => ({
        speaker: isElfName(msg.speaker) ? msg.speaker : ELF_NAMES[idx % 3],
        pitch_item: String(msg.pitch_item || "Mystery Workshop Surprise"),
        estimated_price: Math.min(
          budget,
          Math.max(1, Math.round(Number(msg.estimated_price) || budget)),
        ),
        dialogue: String(msg.dialogue || ""),
      })),
      santa_verdict: {
        winning_gift: String(
          parsed.santa_verdict.winning_gift || "Curated Gift Pick",
        ),
        estimated_price: Math.min(
          budget,
          Math.max(1, Math.round(Number(parsed.santa_verdict.estimated_price) || budget)),
        ),
        winning_elf: isElfName(parsed.santa_verdict.winning_elf)
          ? parsed.santa_verdict.winning_elf
          : "Barnaby",
        reasoning: String(parsed.santa_verdict.reasoning || ""),
        search_query: String(
          parsed.santa_verdict.search_query ||
            parsed.santa_verdict.winning_gift ||
            "",
        ).trim(),
      },
    };

    return NextResponse.json(sanitized);
  } catch (error) {
    console.error("Error in /api/deliberate:", error);
    const info = parseGeminiError(error);
    if (isTransientError(info)) {
      const status = info.code === 429 ? 429 : 503;
      return NextResponse.json(
        {
          error:
            "The workshop elves are briefly swamped with holiday requests right now. Please tap 'Try Summoning Again' in a few seconds!",
        },
        { status },
      );
    }

    return NextResponse.json(
      { error: `Workshop deliberation failed: ${info.message}` },
      { status: 500 },
    );
  }
}
