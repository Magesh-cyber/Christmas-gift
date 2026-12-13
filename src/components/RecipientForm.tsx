"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Clock,
  DollarSign,
  Flame,
  Loader2,
  PackageCheck,
  Plus,
  Scale,
  UserRound,
  X,
} from "lucide-react";
import { BUDGET_PILLS, DEMO_PRESETS, VIBE_OPTIONS } from "@/lib/presets";
import {
  GoldenBellsSvg,
  PeppermintStickSvg,
} from "@/components/ChristmasOrnaments";
import type { DemoPreset, VibeOption } from "@/types/workshop";

interface RecipientFormProps {
  recipient: string;
  interests: string[];
  budget: number;
  vibe: VibeOption;
  isLoading: boolean;
  activePresetId: string | null;
  onChangeRecipient: (value: string) => void;
  onChangeInterests: (value: string[]) => void;
  onChangeBudget: (value: number) => void;
  onChangeVibe: (value: VibeOption) => void;
  onSelectPreset: (preset: DemoPreset) => void;
  onSubmit: (committedInterests: string[]) => void;
}

function getVibeIcon(vibe: VibeOption) {
  switch (vibe) {
    case "Balanced":
      return Scale;
    case "Last-Minute Delivery":
      return Clock;
    case "No Clutter":
      return PackageCheck;
    case "Maximum Chaos":
      return Flame;
  }
}

function HollyCornerTrim() {
  return (
    <svg
      viewBox="0 0 64 44"
      className="pointer-events-none h-9 w-12 drop-shadow-sm"
      aria-hidden="true"
    >
      <path
        d="M8,22 C16,10 26,12 30,22 C22,26 14,27 8,22 Z"
        fill="#15803D"
        stroke="#052E16"
        strokeWidth="1.2"
      />
      <path
        d="M32,12 C42,6 52,12 52,22 C43,23 36,20 32,12 Z"
        fill="#16A34A"
        stroke="#052E16"
        strokeWidth="1.2"
      />
      <circle cx="29" cy="21" r="4" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1" />
      <circle cx="36" cy="24" r="3.6" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1" />
      <circle cx="32" cy="15" r="3.2" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1" />
    </svg>
  );
}

export function RecipientForm({
  recipient,
  interests,
  budget,
  vibe,
  isLoading,
  activePresetId,
  onChangeRecipient,
  onChangeInterests,
  onChangeBudget,
  onChangeVibe,
  onSelectPreset,
  onSubmit,
}: RecipientFormProps) {
  const [interestDraft, setInterestDraft] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const commitDraftTokens = (raw: string): string[] => {
    const tokens = raw
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
    if (tokens.length === 0) return interests;

    const existingLower = new Set(interests.map((item) => item.toLowerCase()));
    const next = [...interests];
    for (const token of tokens) {
      if (!existingLower.has(token.toLowerCase()) && next.length < 12) {
        existingLower.add(token.toLowerCase());
        next.push(token);
      }
    }
    return next;
  };

  const handleAddDraft = () => {
    if (!interestDraft.trim()) return;
    const next = commitDraftTokens(interestDraft);
    onChangeInterests(next);
    setInterestDraft("");
    setFormError(null);
  };

  const handleInterestKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      handleAddDraft();
    } else if (
      e.key === "Backspace" &&
      interestDraft === "" &&
      interests.length > 0
    ) {
      onChangeInterests(interests.slice(0, -1));
    }
  };

  const handleRemoveInterest = (indexToRemove: number) => {
    onChangeInterests(interests.filter((_, idx) => idx !== indexToRemove));
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const finalInterests = interestDraft.trim()
      ? commitDraftTokens(interestDraft)
      : interests;

    if (interestDraft.trim()) {
      onChangeInterests(finalInterests);
      setInterestDraft("");
    }

    if (!recipient.trim()) {
      setFormError("Tell the elves who you are shopping for.");
      return;
    }
    if (finalInterests.length === 0) {
      setFormError("Add at least one interest or hobby so the elves can pitch.");
      return;
    }
    if (!Number.isFinite(budget) || budget < 1) {
      setFormError("Set a budget of at least $1.");
      return;
    }

    setFormError(null);
    onSubmit(finalInterests);
  };

  const sliderValue = Math.min(250, Math.max(5, Number.isFinite(budget) ? budget : 50));

  return (
    <section
      aria-label="The Control Desk"
      className="wood-panel relative flex flex-col rounded-2xl border-2 border-[#7C4A2D] p-3 text-[#1E293B] lg:h-full lg:min-h-0"
    >
      {/* Snow dustings along top carved wood rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 right-10 left-8 flex justify-between"
      >
        <span className="h-2.5 w-20 rounded-full bg-[#FAF7F2]/90 blur-[0.5px]" />
        <span className="h-2 w-14 rounded-full bg-[#FAF7F2]/80 blur-[0.5px]" />
        <span className="h-2.5 w-24 rounded-full bg-[#FAF7F2]/90 blur-[0.5px]" />
      </div>

      {/* Peppermint candy cane & holly corner trims */}
      <div className="pointer-events-none absolute -top-3.5 -left-2 z-10 -rotate-15">
        <PeppermintStickSvg className="h-10 w-9" />
      </div>
      <div className="pointer-events-none absolute -top-3 -right-2 z-10">
        <HollyCornerTrim />
      </div>

      {/* Inner Parchment Ledger Inset on Carved Wood Desk */}
      <div className="workshop-scroll flex-1 rounded-xl border border-[#D97706]/35 bg-[#FAF7F2] p-4 shadow-inner sm:p-5 lg:min-h-0 lg:overflow-y-auto">
        <div className="flex items-center justify-between border-b border-[#1E293B]/10 pb-3">
          <h2 className="font-serif text-lg font-bold tracking-tight text-[#1E293B]">
            Who are you shopping for?
          </h2>
          <GoldenBellsSvg className="h-6 w-6" />
        </div>

        {/* Quick Ideas as Hanging Holiday Gift Tags */}
        <div className="border-b border-[#1E293B]/10 py-4">
          <span className="text-[11px] font-extrabold tracking-wider text-[#B91C1C] uppercase">
            Quick Ideas
          </span>

          <div className="mt-1 flex snap-x snap-mandatory gap-2.5 overflow-x-auto pt-3 pb-1.5 sm:mt-3 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pt-0 sm:pb-0">
            {DEMO_PRESETS.map((preset, idx) => {
              const isActive = activePresetId === preset.id;
              const tiltClass =
                idx === 0
                  ? "-rotate-1 hover:rotate-0"
                  : idx === 1
                    ? "rotate-1 hover:rotate-0"
                    : "-rotate-1 hover:rotate-0";
              return (
                <button
                  key={preset.id}
                  type="button"
                  disabled={isLoading}
                  onClick={() => {
                    setInterestDraft("");
                    setFormError(null);
                    onSelectPreset(preset);
                  }}
                  className={`group relative min-h-[44px] min-w-[152px] shrink-0 snap-start cursor-pointer touch-manipulation rounded-lg border px-2.5 pt-4 pb-2.5 text-left shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] disabled:cursor-not-allowed disabled:opacity-60 sm:min-w-0 ${tiltClass} ${
                    isActive
                      ? "border-[#B91C1C] bg-[#B91C1C] text-white shadow-md"
                      : "border-[#D97706]/45 bg-amber-50/75 text-[#1E293B] hover:border-[#B91C1C] hover:bg-white"
                  }`}
                >
                  {/* Hanging string + punched hole */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-2.5 left-1/2 h-3 w-0.5 -translate-x-1/2 bg-[#D97706]"
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute top-1.5 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full border ${
                      isActive
                        ? "border-amber-200 bg-[#4B2C1D]"
                        : "border-[#D97706] bg-[#341D13]"
                    }`}
                  />
                  <span className="block text-center font-serif text-[11px] font-bold leading-snug">
                    {preset.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <form onSubmit={handleFormSubmit} className="mt-4 space-y-4">
          {/* Recipient */}
          <div>
            <label
              htmlFor="recipient-input"
              className="flex items-center gap-2 text-sm font-semibold text-[#1E293B]"
            >
              <UserRound className="h-4 w-4 text-[#B91C1C]" aria-hidden="true" />
              Recipient Name or Role
            </label>
            <input
              id="recipient-input"
              type="text"
              value={recipient}
              onChange={(e) => {
                onChangeRecipient(e.target.value);
                if (formError) setFormError(null);
              }}
              placeholder='e.g., "Roommate", "Dad", "Secret Santa"'
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#1E293B]/15 bg-white px-3.5 py-2.5 text-base text-[#1E293B] placeholder:text-slate-400 focus:border-[#D97706] focus:outline-none focus:ring-2 focus:ring-[#D97706]/25 sm:text-sm"
            />
          </div>

          {/* Tag-based Interests */}
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="interests-input"
                className="text-sm font-semibold text-[#1E293B]"
              >
                Interests &amp; Hobbies
              </label>
              <span className="text-[11px] text-slate-500">
                Enter or comma to tag
              </span>
            </div>

            <div className="mt-1.5 rounded-xl border border-[#1E293B]/15 bg-white p-2.5 focus-within:border-[#D97706] focus-within:ring-2 focus-within:ring-[#D97706]/25">
              {interests.length > 0 && (
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {interests.map((tag, index) => (
                    <span
                      key={`${tag}-${index}`}
                      className="inline-flex items-center gap-1 rounded-full border border-[#D97706]/35 bg-amber-50 px-2.5 py-1 text-xs font-medium text-[#1E293B]"
                    >
                      <span>{tag}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveInterest(index)}
                        aria-label={`Remove ${tag}`}
                        className="cursor-pointer rounded-full p-0.5 text-slate-500 transition hover:bg-amber-200/70 hover:text-[#B91C1C]"
                      >
                        <X className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-2">
                <input
                  id="interests-input"
                  type="text"
                  value={interestDraft}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val.includes(",")) {
                      const parts = val.split(",");
                      const completed = parts.slice(0, -1).join(",");
                      const trailing = parts[parts.length - 1] ?? "";
                      if (completed.trim()) {
                        onChangeInterests(commitDraftTokens(completed));
                      }
                      setInterestDraft(trailing);
                    } else {
                      setInterestDraft(val);
                    }
                    if (formError) setFormError(null);
                  }}
                  onKeyDown={handleInterestKeyDown}
                  placeholder="e.g., espresso, vinyl records, hiking..."
                  className="w-full bg-transparent px-1 py-1.5 text-base text-[#1E293B] placeholder:text-slate-400 focus:outline-none sm:py-1 sm:text-sm"
                />
                {interestDraft.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={handleAddDraft}
                    className="inline-flex min-h-[40px] shrink-0 cursor-pointer touch-manipulation items-center gap-1 rounded-lg bg-[#071713] px-3 py-1.5 text-xs font-semibold text-[#FAF7F2] transition hover:bg-[#071713]/90"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                    Add
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Budget + Golden Coin Slider */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="budget-input"
                className="flex items-center gap-1.5 text-sm font-semibold text-[#1E293B]"
              >
                <DollarSign className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                Maximum Budget
              </label>
              <span className="rounded-full bg-[#2C1810] px-2.5 py-0.5 font-mono text-xs font-bold text-amber-300">
                ${Number.isFinite(budget) && budget > 0 ? budget : 0}
              </span>
            </div>

            {/* Golden Coin Slider */}
            <div className="mt-2.5 flex items-center gap-3">
              <span className="font-mono text-[11px] text-slate-500">$5</span>
              <input
                aria-label="Budget coin slider"
                type="range"
                min={5}
                max={250}
                step={5}
                value={sliderValue}
                onChange={(e) => {
                  onChangeBudget(Number(e.target.value));
                  if (formError) setFormError(null);
                }}
                className="coin-slider w-full cursor-pointer"
              />
              <span className="font-mono text-[11px] text-slate-500">$250</span>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <div className="relative w-24 shrink-0">
                <span className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 font-mono text-xs text-slate-500">
                  $
                </span>
                <input
                  id="budget-input"
                  type="number"
                  min={1}
                  max={10000}
                  step={1}
                  value={Number.isFinite(budget) && budget > 0 ? budget : ""}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    onChangeBudget(Number.isFinite(val) ? val : 0);
                    if (formError) setFormError(null);
                  }}
                  className="min-h-[44px] w-full rounded-xl border border-[#1E293B]/15 bg-white py-2 pr-2.5 pl-6 font-mono text-base font-semibold text-[#1E293B] focus:border-[#D97706] focus:outline-none focus:ring-2 focus:ring-[#D97706]/25 sm:min-h-0 sm:py-1.5 sm:text-xs"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {BUDGET_PILLS.map((pill) => {
                  const selected = budget === pill;
                  return (
                    <button
                      key={pill}
                      type="button"
                      onClick={() => {
                        onChangeBudget(pill);
                        if (formError) setFormError(null);
                      }}
                      className={`min-h-[44px] min-w-[44px] cursor-pointer touch-manipulation rounded-full border px-3 py-1.5 font-mono text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] sm:min-h-[32px] sm:min-w-0 sm:px-2.5 sm:py-1 ${
                        selected
                          ? "border-[#071713] bg-[#071713] text-amber-300"
                          : "border-[#1E293B]/15 bg-white text-[#1E293B] hover:border-[#D97706] hover:bg-amber-50"
                      }`}
                    >
                      ${pill}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Gift Style Selector Cards */}
          <div>
            <span className="block text-sm font-semibold text-[#1E293B]">
              Gift Style
            </span>
            <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {VIBE_OPTIONS.map((option) => {
                const Icon = getVibeIcon(option.value);
                const isSelected = vibe === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => onChangeVibe(option.value)}
                    className={`flex min-h-[44px] cursor-pointer touch-manipulation items-start gap-2.5 rounded-xl border p-2.5 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] ${
                      isSelected
                        ? "border-[#B91C1C] bg-rose-50/75 shadow-xs ring-1 ring-[#B91C1C]/20"
                        : "border-[#1E293B]/12 bg-white hover:border-[#D97706]/60 hover:bg-amber-50/40"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                        isSelected
                          ? "bg-[#B91C1C] text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold text-[#1E293B]">
                        {option.label}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-snug text-slate-600">
                        {option.description}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {formError && (
            <p
              role="alert"
              className="rounded-xl border border-[#B91C1C]/30 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-[#B91C1C]"
            >
              {formError}
            </p>
          )}

          {/* Pulsing Festive CTA (GPU-only transform/opacity) */}
          <motion.button
            type="submit"
            disabled={isLoading}
            whileHover={isLoading || prefersReducedMotion ? undefined : { scale: 1.015 }}
            whileTap={isLoading || prefersReducedMotion ? undefined : { scale: 0.985 }}
            animate={
              isLoading || prefersReducedMotion
                ? undefined
                : { scale: [1, 1.012, 1] }
            }
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="flex min-h-[48px] w-full cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-xl border border-[#F59E0B]/60 bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#B91C1C] px-5 py-3.5 font-display text-sm font-bold tracking-wider text-[#FAF7F2] shadow-[0_8px_22px_rgba(185,28,28,0.38)] will-change-transform transition hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Summoning the Elves...</span>
              </>
            ) : (
              <span>🎁 Summon the Elves</span>
            )}
          </motion.button>
        </form>
      </div>
    </section>
  );
}
