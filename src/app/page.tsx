"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DeliberationRoom } from "@/components/DeliberationRoom";
import { FairyLights } from "@/components/FairyLights";
import { NiceListDrawer } from "@/components/NiceListDrawer";
import { RecipientForm } from "@/components/RecipientForm";
import { SmoothPanelScroll } from "@/components/SmoothPanelScroll";
import { Snowfall } from "@/components/Snowfall";
import { WinterBackdrop } from "@/components/WinterBackdrop";
import { WorkshopHeader } from "@/components/WorkshopHeader";
import { WorkshopIntroOverlay } from "@/components/WorkshopIntroOverlay";
import {
  playButtonTick,
  playDoorEntranceChime,
  startChristmasMusic,
  stopChristmasMusic,
  unlockAudio,
} from "@/lib/soundEffects";
import type {
  DeliberationResponse,
  DemoPreset,
  SavedGift,
  VibeOption,
  WorkshopBribe,
} from "@/types/workshop";

const NICE_LIST_STORAGE_KEY = "santas-workshop-nice-list-v1";
const NICE_LIST_EVENT = "santas-workshop-nice-list-change";
const INTRO_SEEN_KEY = "santas-workshop-intro-seen-v1";
const INTRO_SEEN_EVENT = "santas-workshop-intro-seen-change";
const EMPTY_SAVED_GIFTS: SavedGift[] = [];

function getIntroSeenSnapshot(): boolean {
  try {
    return window.sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function getIntroSeenServerSnapshot(): boolean {
  return false;
}

function subscribeIntroSeen(callback: () => void): () => void {
  const handler = () => callback();
  window.addEventListener(INTRO_SEEN_EVENT, handler);
  return () => {
    window.removeEventListener(INTRO_SEEN_EVENT, handler);
  };
}

function setIntroSeenStorage(seen: boolean): void {
  try {
    if (seen) {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } else {
      window.sessionStorage.removeItem(INTRO_SEEN_KEY);
    }
    window.dispatchEvent(new Event(INTRO_SEEN_EVENT));
  } catch {
    // Ignore storage errors.
  }
}

let cachedRawNiceList: string | null = null;
let cachedParsedNiceList: SavedGift[] = EMPTY_SAVED_GIFTS;

function getNiceListSnapshot(): SavedGift[] {
  try {
    const raw = window.localStorage.getItem(NICE_LIST_STORAGE_KEY);
    if (raw === cachedRawNiceList) {
      return cachedParsedNiceList;
    }
    cachedRawNiceList = raw;
    if (!raw) {
      cachedParsedNiceList = EMPTY_SAVED_GIFTS;
      return cachedParsedNiceList;
    }
    const parsed = JSON.parse(raw) as Array<Record<string, unknown>>;
    cachedParsedNiceList = Array.isArray(parsed)
      ? parsed.map((item) => ({
          id: String(item.id ?? ""),
          recipient: String(item.recipient ?? ""),
          winning_gift: String(item.winning_gift ?? item.winningGift ?? ""),
          estimated_price: Number(
            item.estimated_price ?? item.totalPrice ?? 0,
          ),
          winning_elf: (item.winning_elf ?? item.winningElf ?? "Barnaby") as
            | "Barnaby"
            | "Clara"
            | "Pip",
          search_query: String(item.search_query ?? ""),
          savedAt: String(item.savedAt ?? ""),
        }))
      : EMPTY_SAVED_GIFTS;
    return cachedParsedNiceList;
  } catch {
    return EMPTY_SAVED_GIFTS;
  }
}

function getNiceListServerSnapshot(): SavedGift[] {
  return EMPTY_SAVED_GIFTS;
}

function subscribeNiceList(callback: () => void): () => void {
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(NICE_LIST_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(NICE_LIST_EVENT, handler);
  };
}

export default function Home() {
  const [recipient, setRecipient] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [budget, setBudget] = useState<number>(50);
  const [vibe, setVibe] = useState<VibeOption>("Balanced");
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const deliberationRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DeliberationResponse | null>(null);
  const [deliberationId, setDeliberationId] = useState(0);
  const [activeBrief, setActiveBrief] = useState<{
    recipient: string;
    interests: string[];
    budget: number;
    vibe: VibeOption;
  }>({
    recipient: "",
    interests: [],
    budget: 50,
    vibe: "Balanced",
  });

  const savedGifts = useSyncExternalStore(
    subscribeNiceList,
    getNiceListSnapshot,
    getNiceListServerSnapshot,
  );
  const introSeen = useSyncExternalStore(
    subscribeIntroSeen,
    getIntroSeenSnapshot,
    getIntroSeenServerSnapshot,
  );
  const [introReplayKey, setIntroReplayKey] = useState(0);
  const [isIntroOpening, setIsIntroOpening] = useState(false);
  const [isNiceListOpen, setIsNiceListOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const isIntroVisible = !introSeen;

  useEffect(() => {
    if (!soundEnabled) {
      stopChristmasMusic();
      return;
    }

    unlockAudio();
    startChristmasMusic();

    const handleFirstGesture = () => {
      unlockAudio();
      startChristmasMusic();
    };

    window.addEventListener("pointerdown", handleFirstGesture, { passive: true });
    window.addEventListener("keydown", handleFirstGesture, { passive: true });
    window.addEventListener("touchstart", handleFirstGesture, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
      window.removeEventListener("touchstart", handleFirstGesture);
    };
  }, [soundEnabled]);

  useEffect(() => {
    try {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.getVoices();
      }
    } catch {
      // Ignore speechSynthesis errors on unsupported mobile browsers
    }
    return () => {
      stopChristmasMusic();
    };
  }, []);

  const persistNiceList = (next: SavedGift[]) => {
    try {
      const serialized = JSON.stringify(next);
      cachedRawNiceList = serialized;
      cachedParsedNiceList = next;
      window.localStorage.setItem(NICE_LIST_STORAGE_KEY, serialized);
      window.dispatchEvent(new Event(NICE_LIST_EVENT));
    } catch {
      // Ignore storage quota errors.
    }
  };

  const savedTotal = useMemo(
    () => savedGifts.reduce((sum, item) => sum + item.estimated_price, 0),
    [savedGifts],
  );

  const isCurrentVerdictSaved = useMemo(() => {
    if (!result) return false;
    return savedGifts.some(
      (item) =>
        item.recipient.toLowerCase() === activeBrief.recipient.toLowerCase() &&
        item.winning_gift.toLowerCase() ===
          result.santa_verdict.winning_gift.toLowerCase() &&
        item.estimated_price === result.santa_verdict.estimated_price,
    );
  }, [result, savedGifts, activeBrief.recipient]);

  const scrollToDeliberationRoom = () => {
    if (typeof window === "undefined") return;
    requestAnimationFrame(() => {
      deliberationRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const runDeliberation = async (params: {
    recipient: string;
    interests: string[];
    budget: number;
    vibe: VibeOption;
    objectionReason?: string;
    previousGift?: string;
    bribe?: WorkshopBribe | null;
  }) => {
    if (isLoading) return;
    unlockAudio();
    setIsLoading(true);
    setError(null);
    setActiveBrief({
      recipient: params.recipient,
      interests: params.interests,
      budget: params.budget,
      vibe: params.vibe,
    });
    scrollToDeliberationRoom();

    try {
      const response = await fetch("/api/deliberate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      });

      const data = (await response.json()) as DeliberationResponse & {
        error?: string;
      };

      if (!response.ok) {
        throw new Error(
          data.error || "The elves couldn't finish the deliberation.",
        );
      }

      setResult(data);
      setDeliberationId((prev) => prev + 1);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong at the North Pole.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectPreset = (preset: DemoPreset) => {
    unlockAudio();
    playButtonTick(soundEnabled);
    setActivePresetId(preset.id);
    setRecipient(preset.recipient);
    setInterests(preset.interests);
    setBudget(preset.budget);
    setVibe(preset.vibe);
  };

  const handleSubmitForm = (committedInterests: string[]) => {
    playButtonTick(soundEnabled);
    void runDeliberation({
      recipient: recipient.trim(),
      interests: committedInterests,
      budget,
      vibe,
    });
  };

  const handleVetoAndRetry = (objectionReason: string) => {
    void runDeliberation({
      recipient: activeBrief.recipient,
      interests: activeBrief.interests,
      budget: activeBrief.budget,
      vibe: activeBrief.vibe,
      objectionReason,
      previousGift: result?.santa_verdict.winning_gift,
    });
  };

  const handleBribeElves = (
    bribe: WorkshopBribe,
    suggestedVibe?: VibeOption,
  ) => {
    const nextVibe = suggestedVibe ?? activeBrief.vibe;
    if (suggestedVibe) {
      setVibe(suggestedVibe);
      setActivePresetId(null);
    }
    void runDeliberation({
      recipient: activeBrief.recipient,
      interests: activeBrief.interests,
      budget: activeBrief.budget,
      vibe: nextVibe,
      bribe,
      previousGift: result?.santa_verdict.winning_gift,
    });
  };

  const handleRetryLast = () => {
    if (!activeBrief.recipient || activeBrief.interests.length === 0) return;
    void runDeliberation(activeBrief);
  };

  const handleSaveToNiceList = () => {
    if (!result || isCurrentVerdictSaved) return;
    const newItem: SavedGift = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      recipient: activeBrief.recipient || recipient.trim(),
      winning_gift: result.santa_verdict.winning_gift,
      estimated_price: result.santa_verdict.estimated_price,
      winning_elf: result.santa_verdict.winning_elf,
      search_query: result.santa_verdict.search_query,
      savedAt: new Date().toISOString(),
    };
    persistNiceList([newItem, ...savedGifts]);
  };

  const handleRemoveSavedItem = (id: string) => {
    persistNiceList(savedGifts.filter((item) => item.id !== id));
  };

  const handleClearSavedList = () => {
    persistNiceList([]);
  };

  const handleToggleSound = () => {
    unlockAudio();
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        startChristmasMusic();
        playButtonTick(true);
      } else {
        stopChristmasMusic();
      }
      return next;
    });
  };

  const handleBeginIntroOpen = () => {
    unlockAudio();
    try {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.getVoices();
      }
    } catch {
      // Ignore speechSynthesis errors on unsupported mobile browsers
    }
    playDoorEntranceChime(soundEnabled);
    if (soundEnabled) {
      startChristmasMusic();
    }
    setIsIntroOpening(true);
  };

  const handleFinishIntroOpen = () => {
    setIntroSeenStorage(true);
    setIsIntroOpening(false);
  };

  const handleSkipIntro = () => {
    unlockAudio();
    if (soundEnabled) {
      startChristmasMusic();
    }
    setIsIntroOpening(false);
    setIntroSeenStorage(true);
  };

  const handleReplayIntro = () => {
    playButtonTick(soundEnabled);
    setIsIntroOpening(false);
    setIntroReplayKey((prev) => prev + 1);
    setIntroSeenStorage(false);
  };

  const workshopScale = isIntroVisible && !isIntroOpening ? 0.96 : 1;

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden lg:h-dvh lg:overflow-hidden">
      <WorkshopIntroOverlay
        key={introReplayKey}
        isOpen={isIntroVisible}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onBeginOpen={handleBeginIntroOpen}
        onFinishOpen={handleFinishIntroOpen}
        onSkip={handleSkipIntro}
      />

      <WinterBackdrop soundEnabled={soundEnabled} />
      <SmoothPanelScroll />
      <Snowfall />
      <FairyLights />

      <WorkshopHeader
        savedCount={savedGifts.length}
        savedTotal={savedTotal}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onReplayIntro={handleReplayIntro}
        onOpenNiceList={() => {
          playButtonTick(soundEnabled);
          setIsNiceListOpen(true);
        }}
      />

      <motion.main
        animate={prefersReducedMotion ? undefined : { scale: workshopScale }}
        transition={{ duration: 1.05, ease: "easeInOut" }}
        className="relative z-30 mx-auto flex w-full max-w-7xl flex-1 flex-col px-3 pt-3 pb-24 will-change-transform sm:px-6 lg:min-h-0 lg:px-8 lg:pt-4 lg:pb-20"
      >
        <div className="grid grid-cols-1 items-stretch gap-5 lg:min-h-0 lg:flex-1 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5 lg:h-full lg:min-h-0">
            <RecipientForm
              recipient={recipient}
              interests={interests}
              budget={budget}
              vibe={vibe}
              isLoading={isLoading}
              activePresetId={activePresetId}
              onChangeRecipient={(val) => {
                setRecipient(val);
                setActivePresetId(null);
              }}
              onChangeInterests={(val) => {
                setInterests(val);
                setActivePresetId(null);
              }}
              onChangeBudget={(val) => {
                setBudget(val);
                setActivePresetId(null);
              }}
              onChangeVibe={(val) => {
                setVibe(val);
                setActivePresetId(null);
              }}
              onSelectPreset={handleSelectPreset}
              onSubmit={handleSubmitForm}
            />
          </div>

          <div
            ref={deliberationRef}
            className="scroll-mt-4 lg:col-span-7 lg:h-full lg:min-h-0"
          >
            <DeliberationRoom
              deliberationId={deliberationId}
              result={result}
              isLoading={isLoading}
              error={error}
              recipient={activeBrief.recipient || recipient}
              budget={activeBrief.budget || budget}
              vibe={activeBrief.vibe || vibe}
              isSaved={isCurrentVerdictSaved}
              soundEnabled={soundEnabled}
              onSaveToNiceList={handleSaveToNiceList}
              onVetoAndRetry={handleVetoAndRetry}
              onBribeElves={handleBribeElves}
              onRetryLast={handleRetryLast}
            />
          </div>
        </div>
      </motion.main>

      <NiceListDrawer
        isOpen={isNiceListOpen}
        items={savedGifts}
        totalBudget={savedTotal}
        onClose={() => setIsNiceListOpen(false)}
        onRemoveItem={handleRemoveSavedItem}
        onClearAll={handleClearSavedList}
      />
    </div>
  );
}
