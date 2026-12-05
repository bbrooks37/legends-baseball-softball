"use client";

import React, { useState } from "react";
import {
  Heart,
  ExternalLink,
  Phone,
  Mail,
  Trophy,
  Users,
  Ticket,
  Award,
  Share2,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONTENT, SQUARE_CONFIG } from "@/data/legendsData";
import DonationModal from "@/components/DonationModal";

export default function LegendsHomePage() {
  const [donationOpen, setDonationOpen] = useState(false);
  const [presetAmount, setPresetAmount] = useState<number>(50);
  const [copiedShare, setCopiedShare] = useState(false);

  const openDonationWithAmount = (amount: number) => {
    setPresetAmount(amount);
    setDonationOpen(true);
  };

  const handleShare = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-red-600 selection:text-white">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-black/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src="/images/legends_duo.JPG"
              alt="Legends Baseball & Softball Logo"
              className="h-10 w-10 rounded-lg border border-red-600/50 object-cover"
            />
            <div>
              <span className="block text-sm font-black tracking-wider text-white sm:text-base">
                LEGENDS
              </span>
              <span className="block text-[11px] font-medium text-zinc-400">
                Polk County, FL
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={SITE_CONTENT.contactCard.phoneHref}
              className="hidden items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs font-semibold text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-800 sm:flex"
            >
              <Phone className="h-3.5 w-3.5 text-red-500" />
              {SITE_CONTENT.contactCard.phoneDisplay}
            </a>

            <button
              onClick={handleShare}
              className="rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-zinc-300 transition hover:border-zinc-700 hover:text-white"
              title="Share this page"
              aria-label="Share this page"
            >
              <Share2 className="h-4 w-4" />
            </button>

            <button
              onClick={() => openDonationWithAmount(50)}
              className="flex items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-bold uppercase tracking-wide text-white shadow-lg shadow-red-600/30 transition hover:bg-red-500 sm:text-sm"
            >
              <Heart className="h-4 w-4 fill-white" />
              Donate
            </button>
          </div>
        </div>
        {copiedShare && (
          <div className="bg-emerald-600 py-1 text-center text-xs font-semibold text-white">
            Page link copied to clipboard!
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-zinc-800/80 bg-gradient-to-b from-zinc-900 via-zinc-950 to-zinc-950">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: "url('/images/legends_background.JPG')" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(220,38,38,0.2),_transparent_65%)]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
          {/* Left Copy */}
          <div className="space-y-6 text-center lg:col-span-7 lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-red-400">
              <Trophy className="h-3.5 w-3.5" />
              Over 175 College Scholarships &amp; Draft Picks
            </div>

            <h1 className="text-4xl font-black uppercase tracking-tight text-white sm:text-5xl lg:text-6xl">
              {SITE_CONTENT.title}
            </h1>

            <p className="text-lg font-semibold text-amber-400 sm:text-xl">
              {SITE_CONTENT.subtitle}
            </p>

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-zinc-300 lg:mx-0">
              {SITE_CONTENT.description}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-col justify-center gap-3.5 pt-2 sm:flex-row lg:justify-start">
              <button
                onClick={() => openDonationWithAmount(50)}
                className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-7 py-4 text-base font-extrabold uppercase tracking-wide text-white shadow-xl shadow-red-600/25 transition hover:-translate-y-0.5 hover:bg-red-500"
              >
                <Heart className="h-5 w-5 fill-white" />
                Donate to Legends
              </button>

              <a
                href={SITE_CONTENT.playerCta.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-6 py-4 text-base font-bold text-white transition hover:border-zinc-500 hover:bg-zinc-800"
              >
                Become a Legend
                <ExternalLink className="h-4 w-4 text-zinc-400" />
              </a>
            </div>
          </div>

          {/* Right Mascot Visual */}
          <div className="flex justify-center lg:col-span-5">
            <div className="relative w-full max-w-md overflow-hidden rounded-3xl border-2 border-zinc-800 bg-black p-3 shadow-2xl shadow-red-950/30">
              <img
                src="/images/legends_duo.JPG"
                alt="Legends Baseball and Softball Mascots"
                className="h-auto w-full rounded-2xl object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Square Donation Highlight Bar */}
      <section
        id="donate"
        className="border-b border-zinc-800/80 bg-zinc-900/60 py-12"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-3xl border border-red-500/30 bg-gradient-to-br from-zinc-900 via-zinc-900 to-red-950/30 p-6 shadow-xl sm:p-10">
            <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
              <div className="space-y-3 text-center lg:max-w-xl lg:text-left">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-red-600/20 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-red-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Square Secure Donations
                </span>
                <h2 className="text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                  Support Our Athletes &amp; Facility
                </h2>
                <p className="text-sm leading-relaxed text-zinc-300">
                  Every contribution helps support travel tournament costs,
                  training equipment, facility upkeep, and scholarship
                  opportunities for Polk County baseball and softball athletes.
                  Select an amount to donate securely via credit card, Apple Pay,
                  or Google Pay.
                </p>
              </div>

              <div className="w-full max-w-md space-y-3">
                <div className="grid grid-cols-3 gap-2.5">
                  {SQUARE_CONFIG.presetAmounts.slice(0, 3).map((amt) => (
                    <button
                      key={amt}
                      onClick={() => openDonationWithAmount(amt)}
                      className="rounded-xl border border-zinc-700 bg-zinc-950 py-3 text-center text-lg font-extrabold text-white transition hover:border-red-500 hover:bg-red-600"
                    >
                      ${amt}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => openDonationWithAmount(100)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-lg shadow-red-600/25 transition hover:bg-red-500"
                >
                  <Heart className="h-4 w-4 fill-white" />
                  Custom Amount / Donate Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Action Cards: Sponsor, Player Interest, Trainers, Raffle */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Card 1: Sponsor */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-8">
            <div className="space-y-3">
              <h2 className="text-2xl font-extrabold text-red-500">
                {SITE_CONTENT.sponsorCta.heading}
              </h2>
              <p className="text-sm text-zinc-400">
                Partner with Legends Baseball &amp; Softball and showcase your
                business to families across Polk County and Central Florida.
              </p>
            </div>
            <div className="pt-6">
              <a
                href={SITE_CONTENT.sponsorCta.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-zinc-950 transition hover:bg-zinc-200 sm:w-auto"
              >
                {SITE_CONTENT.sponsorCta.buttonLabel}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Card 2: Become a Legend */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-8">
            <div className="space-y-3">
              <h2 className="text-2xl font-extrabold text-red-500">
                {SITE_CONTENT.playerCta.heading}
              </h2>
              <p className="text-sm text-zinc-300">
                {SITE_CONTENT.playerCta.subtext}
              </p>
            </div>
            <div className="pt-6">
              <a
                href={SITE_CONTENT.playerCta.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-500 sm:w-auto"
              >
                {SITE_CONTENT.playerCta.buttonLabel}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Card 3: Lessons with Legends Trainers */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-red-500">
              {SITE_CONTENT.trainers.heading}
            </h2>
            <div className="mt-4 space-y-3">
              {SITE_CONTENT.trainers.list.map((trainer) => (
                <div
                  key={trainer.name}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-zinc-950/80 px-4 py-3"
                >
                  <span className="font-bold text-white">{trainer.name}</span>
                  <a
                    href={trainer.value}
                    target={trainer.type === "link" ? "_blank" : undefined}
                    rel={
                      trainer.type === "link"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="text-sm font-semibold text-amber-400 underline decoration-amber-400/50 underline-offset-4 hover:text-amber-300"
                  >
                    {trainer.display}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Card 4: Raffle Tickets */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-red-500">
                <Ticket className="h-5 w-5" />
                <h2 className="text-2xl font-extrabold">
                  {SITE_CONTENT.raffle.heading}
                </h2>
              </div>
              <p className="text-sm font-bold tracking-wide text-zinc-200">
                {SITE_CONTENT.raffle.subtext}
              </p>
            </div>
            <div className="pt-6">
              <button
                onClick={() => openDonationWithAmount(25)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/40 bg-amber-400/10 px-5 py-3 text-sm font-bold text-amber-300 transition hover:bg-amber-400/20 sm:w-auto"
              >
                Download / Support Fundraising Raffle
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section className="border-y border-zinc-800/80 bg-zinc-900/40 py-14">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <h2 className="inline-block border-b-2 border-red-600 pb-2 text-3xl font-black text-red-500">
            {SITE_CONTENT.sponsorsHeading}
          </h2>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {SITE_CONTENT.sponsors.map((sponsor, idx) => (
              <div
                key={sponsor}
                className="flex items-center gap-3.5 rounded-xl border border-zinc-800 bg-zinc-950 px-5 py-4 text-left"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-600/20 text-xs font-extrabold text-red-400">
                  {idx + 1}
                </span>
                <span className="font-semibold text-amber-300">{sponsor}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mascot Split Showcase (Baseball & Softball) */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-2xl border border-zinc-800 bg-black p-4">
            <img
              src="/images/legends_baseball.PNG"
              alt="Legends Travel Baseball Mascot"
              className="h-24 w-24 rounded-xl object-contain sm:h-28 sm:w-28"
            />
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-red-500">
                Travel Baseball
              </span>
              <h3 className="text-xl font-black text-white">
                Legends Baseball
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Developing high-level athletes in Polk County, FL for
                collegiate and professional opportunities.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-zinc-800 bg-black p-4">
            <img
              src="/images/legends_softball.PNG"
              alt="Legends Travel Softball Mascot"
              className="h-24 w-24 rounded-xl object-contain sm:h-28 sm:w-28"
            />
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Travel Softball
              </span>
              <h3 className="text-xl font-black text-white">
                Legends Softball
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Competitive fastpitch coaching led by experienced directors
                and former collegiate players.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Coaches & Staff + College Commitments Grid */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Coaches & Staff */}
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2.5 border-b border-zinc-800 pb-4">
              <Users className="h-6 w-6 text-red-500" />
              <h2 className="text-2xl font-black uppercase text-red-500">
                {SITE_CONTENT.coachesHeading}
              </h2>
            </div>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {SITE_CONTENT.coachesAndStaff.map((person) => (
                <li
                  key={person}
                  className="flex items-start gap-2.5 rounded-lg bg-zinc-950/70 px-3.5 py-2.5 text-sm text-zinc-200"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                  <span>{person}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* College Commitments / Draft Picks */}
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-2.5 border-b border-zinc-800 pb-4">
              <Award className="h-6 w-6 text-red-500" />
              <h2 className="text-2xl font-black text-red-500">
                {SITE_CONTENT.commitmentsHeading}
              </h2>
            </div>

            <div className="mt-6 space-y-2">
              {SITE_CONTENT.commitments.map((entry) => (
                <div
                  key={entry.year}
                  className="flex items-center justify-between rounded-lg border border-zinc-800/80 bg-zinc-950/70 px-4 py-2 text-sm"
                >
                  <span className="font-bold text-zinc-400">{entry.year}:</span>
                  <span className="font-semibold text-white">
                    {entry.athletes.length > 0
                      ? entry.athletes.join(", ")
                      : "—"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Card & Footer */}
      <footer className="border-t border-zinc-800 bg-black py-14">
        <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/90 p-8 shadow-2xl">
            <img
              src="/images/legends_logo.JPG"
              alt="Legends Baseball Nation"
              className="mx-auto h-20 w-20 rounded-2xl border border-zinc-700 object-cover"
            />
            <h3 className="mt-4 text-2xl font-black text-white">
              {SITE_CONTENT.contactCard.name}
            </h3>
            <p className="text-xs font-semibold uppercase tracking-wider text-red-500">
              Operations Director &amp; Head Coach
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <a
                href={`mailto:${SITE_CONTENT.contactCard.email}`}
                className="flex items-center justify-center gap-2 font-semibold text-amber-400 hover:text-amber-300"
              >
                <Mail className="h-4 w-4" />
                {SITE_CONTENT.contactCard.email}
              </a>

              <a
                href={SITE_CONTENT.contactCard.phoneHref}
                className="flex items-center justify-center gap-2 font-semibold text-amber-400 hover:text-amber-300"
              >
                <Phone className="h-4 w-4" />
                {SITE_CONTENT.contactCard.phoneDisplay}
              </a>
            </div>

            <div className="mt-6 border-t border-zinc-800 pt-6">
              <button
                onClick={() => openDonationWithAmount(50)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-500"
              >
                <Heart className="h-4 w-4 fill-white" />
                Support Legends Program
              </button>
            </div>
          </div>

          <p className="mt-8 text-xs text-zinc-500">
            © {new Date().getFullYear()} Legends Baseball &amp; Softball • Polk
            County, FL
          </p>
        </div>
      </footer>

      {/* Interactive Square Donation Modal */}
      <DonationModal
        isOpen={donationOpen}
        onClose={() => setDonationOpen(false)}
        initialAmount={presetAmount}
      />
    </div>
  );
}