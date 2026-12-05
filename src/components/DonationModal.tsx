"use client";

import React, { useState } from "react";
import { X, ShieldCheck, CreditCard, ExternalLink, Heart } from "lucide-react";
import { SQUARE_CONFIG } from "@/data/legendsData";

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialAmount?: number;
}

export default function DonationModal({
  isOpen,
  onClose,
  initialAmount = 50,
}: DonationModalProps) {
  const [selectedAmount, setSelectedAmount] = useState<number | "custom">(
    initialAmount
  );
  const [customAmount, setCustomAmount] = useState<string>("75");
  const [playerCredit, setPlayerCredit] = useState<string>("");
  const [showDemoReceipt, setShowDemoReceipt] = useState(false);

  if (!isOpen) return null;

  const activeTotal =
    selectedAmount === "custom"
      ? Math.max(1, Number(customAmount) || 0)
      : selectedAmount;

  const handleProceedToSquare = (e: React.FormEvent) => {
    e.preventDefault();
    setShowDemoReceipt(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-white shadow-2xl">
        {/* Top Accent Bar */}
        <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/90 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-600/20 text-red-500">
              <Heart className="h-5 w-5 fill-red-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold tracking-tight">
                Support Legends Baseball &amp; Softball
              </h3>
              <p className="text-xs text-zinc-400">
                Powered by Square Secure Checkout
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              setShowDemoReceipt(false);
              onClose();
            }}
            className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
            aria-label="Close donation modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!showDemoReceipt ? (
          <form onSubmit={handleProceedToSquare} className="space-y-5 p-6">
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Select Contribution Amount
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {SQUARE_CONFIG.presetAmounts.map((amt) => (
                  <button
                    type="button"
                    key={amt}
                    onClick={() => setSelectedAmount(amt)}
                    className={`rounded-xl border py-3 text-center text-base font-bold transition ${
                      selectedAmount === amt
                        ? "border-red-500 bg-red-600 text-white shadow-lg shadow-red-600/25"
                        : "border-zinc-800 bg-zinc-900 text-zinc-200 hover:border-zinc-700 hover:bg-zinc-800"
                    }`}
                  >
                    ${amt}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setSelectedAmount("custom")}
                  className={`rounded-xl border py-3 text-center text-sm font-bold transition ${
                    selectedAmount === "custom"
                      ? "border-red-500 bg-red-600 text-white shadow-lg shadow-red-600/25"
                      : "border-zinc-800 bg-zinc-900 text-zinc-200 hover:border-zinc-700 hover:bg-zinc-800"
                  }`}
                >
                  Custom
                </button>
              </div>
            </div>

            {selectedAmount === "custom" && (
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                  Enter Custom Amount (USD)
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-zinc-400">
                    $
                  </span>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    required
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-900 py-2.5 pl-8 pr-4 text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                Player / Team Note (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g., 14U Travel Team or Athlete Name"
                value={playerCredit}
                onChange={(e) => setPlayerCredit(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-red-500 focus:outline-none"
              />
            </div>

            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200">
              <strong>Live Preview Mode:</strong> Once connected, clicking below
              routes donors directly to your official{" "}
              <code className="rounded bg-black/40 px-1 py-0.5 text-amber-300">
                square.link
              </code>{" "}
              checkout page supporting Credit Cards, Apple Pay, and Google Pay.
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3.5 text-base font-bold text-white shadow-lg shadow-red-600/30 transition hover:bg-red-500"
            >
              <CreditCard className="h-5 w-5" />
              Continue to Square Checkout (${activeTotal})
            </button>

            <div className="flex items-center justify-center gap-2 text-xs text-zinc-500">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span>256-bit SSL Encrypted • PCI-DSS Compliant via Square</span>
            </div>
          </form>
        ) : (
          <div className="space-y-4 p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <h4 className="text-xl font-bold">Square Link Ready to Connect</h4>
            <p className="text-sm text-zinc-400">
              In production, this redirects straight to your Square account for{" "}
              <span className="font-semibold text-white">${activeTotal}</span>
              {playerCredit ? ` (Note: ${playerCredit})` : ""}.
            </p>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-3 text-left text-xs">
              <p className="text-zinc-400">Target Square Endpoint:</p>
              <p className="mt-1 break-all font-mono text-emerald-400">
                {SQUARE_CONFIG.placeholderCheckoutUrl}
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowDemoReceipt(false)}
                className="flex-1 rounded-xl border border-zinc-700 py-2.5 text-sm font-semibold text-zinc-300 hover:bg-zinc-800"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowDemoReceipt(false);
                  onClose();
                }}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-red-600 py-2.5 text-sm font-semibold text-white hover:bg-red-500"
              >
                Done <ExternalLink className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}