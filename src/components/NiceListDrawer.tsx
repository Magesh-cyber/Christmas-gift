"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  ExternalLink,
  ScrollText,
  Trash2,
  X,
} from "lucide-react";
import { ELF_PROFILES } from "@/lib/presets";
import type { SavedGift } from "@/types/workshop";

interface NiceListDrawerProps {
  isOpen: boolean;
  items: SavedGift[];
  totalBudget: number;
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
}

const BUDGET_CAP_KEY = "santas-workshop-holiday-cap-v1";
const BUDGET_CAP_EVENT = "santas-workshop-holiday-cap-change";
const DEFAULT_CAP = 250;

function getBudgetCapSnapshot(): number {
  try {
    const raw = window.localStorage.getItem(BUDGET_CAP_KEY);
    if (!raw) return DEFAULT_CAP;
    const num = Number(raw);
    return Number.isFinite(num) && num > 0 ? num : DEFAULT_CAP;
  } catch {
    return DEFAULT_CAP;
  }
}

function getBudgetCapServerSnapshot(): number {
  return DEFAULT_CAP;
}

function subscribeBudgetCap(callback: () => void): () => void {
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(BUDGET_CAP_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(BUDGET_CAP_EVENT, handler);
  };
}

function saveBudgetCap(cap: number): void {
  try {
    window.localStorage.setItem(BUDGET_CAP_KEY, String(cap));
    window.dispatchEvent(new Event(BUDGET_CAP_EVENT));
  } catch {
    // Ignore storage quota errors.
  }
}

export function NiceListDrawer({
  isOpen,
  items,
  totalBudget,
  onClose,
  onRemoveItem,
  onClearAll,
}: NiceListDrawerProps) {
  const budgetCap = useSyncExternalStore(
    subscribeBudgetCap,
    getBudgetCapSnapshot,
    getBudgetCapServerSnapshot,
  );
  const [copied, setCopied] = useState(false);

  // Close drawer on Esc key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleCopyNiceList = async () => {
    if (items.length === 0) return;
    const lines = [
      `Santa's Nice List (${items.length} gifts — Total: $${totalBudget})`,
      ...items.map(
        (item, idx) =>
          `${idx + 1}. ${item.recipient}: ${item.winning_gift} ($${item.estimated_price}) — https://www.amazon.com/s?k=${encodeURIComponent(item.search_query)}`,
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unsupported or blocked.
    }
  };

  const progressRatio = budgetCap > 0 ? totalBudget / budgetCap : 0;
  const progressPercent = Math.min(100, Math.round(progressRatio * 100));
  const isOverCap = totalBudget > budgetCap;
  const isNearCap = !isOverCap && progressRatio >= 0.75;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60"
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Saved Nice List"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col border-l border-[#D97706]/30 bg-[#FAF7F2] text-[#1E293B] shadow-2xl"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-[#1E293B]/10 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#B91C1C] text-white">
                  <ScrollText className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold tracking-wide text-[#1E293B]">
                    Santa&apos;s Nice List
                  </h2>
                  <p className="text-xs text-slate-500">
                    {items.length} {items.length === 1 ? "gift" : "gifts"} saved
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Nice List"
                className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer touch-manipulation items-center justify-center rounded-full p-2 text-slate-500 transition hover:bg-slate-200/70 hover:text-[#1E293B]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Total Budget Counter & Holiday Cap Progress Bar */}
            <div className="border-b border-[#D97706]/25 bg-amber-50/70 px-6 py-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-wider text-slate-600 uppercase">
                  Total Nice List Spend
                </span>
                <span
                  className={`font-mono text-xl font-bold ${
                    isOverCap ? "text-[#B91C1C]" : "text-[#071713]"
                  }`}
                >
                  ${totalBudget.toFixed(2).replace(/\.00$/, "")}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 text-xs">
                <label
                  htmlFor="holiday-budget-cap"
                  className="font-semibold text-slate-600"
                >
                  Holiday Budget Cap:
                </label>
                <div className="relative w-24">
                  <span className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 font-mono text-xs text-slate-500">
                    $
                  </span>
                  <input
                    id="holiday-budget-cap"
                    type="number"
                    min={10}
                    max={50000}
                    step={10}
                    value={budgetCap}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (Number.isFinite(val) && val > 0) {
                        saveBudgetCap(val);
                      }
                    }}
                    className="min-h-[44px] w-full rounded-lg border border-[#D97706]/40 bg-white py-1.5 pr-2 pl-6 font-mono text-base font-bold text-[#1E293B] focus:border-[#D97706] focus:outline-none sm:min-h-0 sm:py-1 sm:text-xs"
                  />
                </div>
              </div>

              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: progressPercent / 100 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  style={{ transformOrigin: "left" }}
                  className={`h-full w-full rounded-full will-change-transform ${
                    isOverCap
                      ? "bg-[#B91C1C]"
                      : isNearCap
                        ? "bg-[#D97706]"
                        : "bg-emerald-600"
                  }`}
                />
              </div>

              <p className="mt-1.5 text-[11px] font-medium text-slate-600">
                {isOverCap
                  ? `Over cap by $${(totalBudget - budgetCap).toFixed(0)}`
                  : `$${(budgetCap - totalBudget).toFixed(0)} remaining under cap`}
              </p>
            </div>

            {/* Saved Items */}
            <div className="workshop-scroll flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ScrollText
                    className="h-10 w-10 text-slate-300"
                    aria-hidden="true"
                  />
                  <p className="mt-3 font-serif text-base font-semibold text-[#1E293B]">
                    Your Nice List is empty
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-slate-500">
                    Save gifts from Santa&apos;s verdict to track your holiday
                    shopping.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map((item) => {
                    const elfProfile = ELF_PROFILES[item.winning_elf];
                    const shopUrl = `https://www.amazon.com/s?k=${encodeURIComponent(
                      item.search_query,
                    )}`;
                    return (
                      <li
                        key={item.id}
                        className="rounded-xl border border-[#1E293B]/12 bg-white p-4 shadow-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                              For {item.recipient}
                            </span>
                            <h3 className="mt-0.5 font-serif text-base font-bold text-[#1E293B]">
                              {item.winning_gift}
                            </h3>
                          </div>
                          <span className="shrink-0 rounded-full bg-[#071713] px-2.5 py-0.5 font-mono text-xs font-bold text-amber-300">
                            ${item.estimated_price}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${elfProfile.pillBg} ${elfProfile.pillText}`}
                          >
                            {item.winning_elf}&apos;s pick
                          </span>

                          <div className="flex items-center gap-2">
                            <a
                              href={shopUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] touch-manipulation items-center gap-1 rounded-lg border border-[#1E293B]/15 px-3 py-1.5 text-[11px] font-semibold text-[#1E293B] transition hover:border-[#D97706] hover:bg-amber-50 sm:min-h-[32px] sm:px-2.5 sm:py-1"
                            >
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              Amazon
                            </a>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              aria-label={`Remove ${item.winning_gift} from Nice List`}
                              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer touch-manipulation items-center justify-center rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-[#B91C1C] sm:min-h-[32px] sm:min-w-[32px]"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="flex items-center gap-2.5 border-t border-[#1E293B]/10 px-6 py-4">
                <button
                  type="button"
                  onClick={() => void handleCopyNiceList()}
                  className="flex min-h-[44px] flex-1 cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-xl border border-[#D97706] bg-amber-50 px-4 py-2.5 text-xs font-bold text-[#1E293B] transition hover:bg-amber-100"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
                      Copy Nice List
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClearAll}
                  className="flex min-h-[44px] cursor-pointer touch-manipulation items-center justify-center gap-1.5 rounded-xl border border-[#B91C1C]/30 bg-rose-50/70 px-4 py-2.5 text-xs font-bold text-[#B91C1C] transition hover:bg-rose-100"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Clear
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
