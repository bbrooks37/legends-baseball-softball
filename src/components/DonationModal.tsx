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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl">
        {/* Top Accent Bar */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-600">
              <Heart className="h-5 w-5 fill-red-600" />
            </div>
            <div>
              <h3 className="text-lg font-black tracking-tight text-slate-900">
                Support Legends Baseball &amp; Softball
              </h3>
              <p className="text-xs font-medium text-slate-500">
                Powered by Square Secure Checkout
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              setShowDemoReceipt(false);
              onClose();
            }}
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900"
            aria-label="Close donation modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!showDemoReceipt ? (
          <form onSubmit={handleProceedToSquare} className="space-y-5 p-6">
            <div>
              <label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Select Contribution Amount
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {SQUARE_CONFIG.presetAmounts.map((amt: number) => (
                  <button
                    type="button"
                    key={amt}
                    onClick={() => setSelectedAmount(amt)}
                    className={`rounded-xl border-2 py-3 text-center text-base font-black transition ${
                      selectedAmount === amt
                        ? "border-red-600 bg-red-600 text-white shadow-md shadow-red-600/20"
                        : "border-slate-200 bg-slate-50 text-slate-900 hover:border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    ${amt}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setSelectedAmount("custom")}
                  className={`rounded-xl border-2 py-3 text-center text-sm font-black transition ${
                    selectedAmount === "custom"
                      ? "border-red-600 bg-red-600 text-white shadow-md shadow-red-600/20"
                      : "border-slate-200 bg-slate-50 text-slate-900 hover:border-slate-300 hover:bg-slate-100"
                  }`}
                >
                  Custom
                </button>
              </div>
            </div>

            {selectedAmount === "custom" && (
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-700">
                  Enter Custom Amount (USD)
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center font-bold text-slate-500">
                    $
                  </span>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    required
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full rounded-xl border-2 border-slate-200 bg-white py-2.5 pl-8 pr-4 font-bold text-slate-900 focus:border-red-600 focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-700">
                Player / Team Note (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g., 14U Travel Team or Athlete Name"
                value={playerCredit}
                onChange={(e) => setPlayerCredit(e.target.value)}
                className="w-full rounded-xl border-2 border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-red-600 focus:outline-none"
              />
            </div>

            <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs font-medium text-amber-950">
              <strong>Live Preview Mode:</strong> Once connected, clicking below
              routes donors directly to your official{" "}
              <code className="rounded bg-amber-200/80 px-1.5 py-0.5 font-bold text-amber-950">
                square.link
              </code>{" "}
              checkout page supporting Credit Cards, Apple Pay, and Google Pay.
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3.5 text-base font-extrabold text-white shadow-lg shadow-red-600/25 transition hover:bg-red-700"
            >
              <CreditCard className="h-5 w-5" />
              Continue to Square Checkout (${activeTotal})
            </button>

            <div className="flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>256-bit SSL Encrypted • PCI-DSS Compliant via Square</span>
            </div>
          </form>
        ) : (
          <div className="space-y-4 p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <h4 className="text-xl font-black text-slate-900">
              Square Link Ready to Connect
            </h4>
            <p className="text-sm text-slate-600">
              In production, this redirects straight to your Square account for{" "}
              <span className="font-bold text-slate-900">${activeTotal}</span>
              {playerCredit ? ` (Note: ${playerCredit})` : ""}.
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-left text-xs">
              <p className="font-semibold text-slate-500">
                Target Square Endpoint:
              </p>
              <p className="mt-1 break-all font-mono font-bold text-emerald-700">
                {SQUARE_CONFIG.placeholderCheckoutUrl}
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowDemoReceipt(false)}
                className="flex-1 rounded-xl border-2 border-slate-200 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-100"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowDemoReceipt(false);
                  onClose();
                }}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-red-600 py-2.5 text-sm font-bold text-white hover:bg-red-700"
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