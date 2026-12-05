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
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-red-600 selection:text-white">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src="/images/legends_duo.JPG"
              alt="Legends Baseball & Softball Logo"
              className="h-11 w-11 rounded-xl border border-slate-200 bg-black object-cover shadow-sm"
            />
            <div>
              <span className="block text-base font-black tracking-wider text-slate-900 sm:text-lg">
                LEGENDS
              </span>
              <span className="block text-xs font-semibold text-red-600">
                Polk County, FL
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={SITE_CONTENT.contactCard.phoneHref}
              className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-800 transition hover:border-slate-300 hover:bg-slate-200 sm:flex"
            >
              <Phone className="h-3.5 w-3.5 text-red-600" />
              {SITE_CONTENT.contactCard.phoneDisplay}
            </a>

            <button
              onClick={handleShare}
              className="rounded-xl border border-slate-200 bg-slate-100 p-2.5 text-slate-700 transition hover:border-slate-300 hover:bg-slate-200 hover:text-slate-900"
              title="Share this page"
              aria-label="Share this page"
            >
              <Share2 className="h-4 w-4" />
            </button>

            <button
              onClick={() => openDonationWithAmount(50)}
              className="flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wide text-white shadow-md shadow-red-600/20 transition hover:bg-red-700 sm:text-sm"
            >
              <Heart className="h-4 w-4 fill-white" />
              Donate
            </button>
          </div>
        </div>
        {copiedShare && (
          <div className="bg-emerald-600 py-1.5 text-center text-xs font-bold text-white">
            Page link copied to clipboard!
          </div>
        )}
      </header>

      {/* Bright Daylight Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white via-slate-50 to-slate-100">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: "url('/images/legends_background.JPG')" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(220,38,38,0.08),_transparent_60%)]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-20">
          {/* Left Copy */}
          <div className="space-y-6 text-center lg:col-span-7 lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-red-700 shadow-xs">
              <Trophy className="h-3.5 w-3.5 text-red-600" />
              Over 175 College Scholarships &amp; Draft Picks
            </div>

            <h1 className="text-4xl font-black uppercase tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              {SITE_CONTENT.title}
            </h1>

            <p className="text-lg font-extrabold text-red-600 sm:text-xl">
              {SITE_CONTENT.subtitle}
            </p>

            <p className="mx-auto max-w-2xl text-base font-medium leading-relaxed text-slate-700 sm:text-lg lg:mx-0">
              {SITE_CONTENT.description}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-col justify-center gap-3.5 pt-2 sm:flex-row lg:justify-start">
              <button
                onClick={() => openDonationWithAmount(50)}
                className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-7 py-4 text-base font-extrabold uppercase tracking-wide text-white shadow-lg shadow-red-600/25 transition hover:-translate-y-0.5 hover:bg-red-700"
              >
                <Heart className="h-5 w-5 fill-white" />
                Donate to Legends
              </button>

              <a
                href={SITE_CONTENT.playerCta.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border-2 border-slate-900 bg-white px-6 py-4 text-base font-extrabold text-slate-900 shadow-xs transition hover:bg-slate-900 hover:text-white"
              >
                Become a Legend
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Mascot Visual */}
          <div className="flex justify-center lg:col-span-5">
            <div className="relative w-full max-w-md overflow-hidden rounded-3xl border-4 border-white bg-black p-3 shadow-2xl ring-1 ring-slate-200">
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
        className="border-b border-slate-200 bg-white py-12"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-3xl border-2 border-red-200 bg-gradient-to-br from-red-50 via-white to-amber-50/70 p-6 shadow-lg sm:p-10">
            <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
              <div className="space-y-3 text-center lg:max-w-xl lg:text-left">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Square Secure Donations
                </span>
                <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 sm:text-3xl">
                  Support Our Athletes &amp; Facility
                </h2>
                <p className="text-sm font-medium leading-relaxed text-slate-700 sm:text-base">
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
                      className="rounded-xl border-2 border-slate-200 bg-white py-3.5 text-center text-lg font-black text-slate-900 shadow-xs transition hover:border-red-600 hover:bg-red-600 hover:text-white"
                    >
                      ${amt}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => openDonationWithAmount(100)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-4 text-sm font-extrabold uppercase tracking-wider text-white shadow-md shadow-red-600/20 transition hover:bg-red-700"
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
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="space-y-3">
              <h2 className="text-2xl font-black text-red-600">
                {SITE_CONTENT.sponsorCta.heading}
              </h2>
              <p className="text-sm font-medium leading-relaxed text-slate-600">
                Partner with Legends Baseball &amp; Softball and showcase your
                business to families across Polk County and Central Florida.
              </p>
            </div>
            <div className="pt-6">
              <a
                href={SITE_CONTENT.sponsorCta.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3.5 text-sm font-bold text-white shadow-xs transition hover:bg-slate-800 sm:w-auto"
              >
                {SITE_CONTENT.sponsorCta.buttonLabel}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Card 2: Become a Legend */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="space-y-3">
              <h2 className="text-2xl font-black text-red-600">
                {SITE_CONTENT.playerCta.heading}
              </h2>
              <p className="text-sm font-medium leading-relaxed text-slate-700">
                {SITE_CONTENT.playerCta.subtext}
              </p>
            </div>
            <div className="pt-6">
              <a
                href={SITE_CONTENT.playerCta.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3.5 text-sm font-bold text-white shadow-xs transition hover:bg-red-700 sm:w-auto"
              >
                {SITE_CONTENT.playerCta.buttonLabel}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Card 3: Lessons with Legends Trainers */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-black text-red-600">
              {SITE_CONTENT.trainers.heading}
            </h2>
            <div className="mt-4 space-y-3">
              {SITE_CONTENT.trainers.list.map((trainer) => (
                <div
                  key={trainer.name}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5"
                >
                  <span className="font-extrabold text-slate-900">
                    {trainer.name}
                  </span>
                  <a
                    href={trainer.value}
                    target={trainer.type === "link" ? "_blank" : undefined}
                    rel={
                      trainer.type === "link"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="text-sm font-bold text-red-600 underline decoration-red-300 underline-offset-4 hover:text-red-700"
                  >
                    {trainer.display}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Card 4: Raffle Tickets */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-red-600">
                <Ticket className="h-6 w-6" />
                <h2 className="text-2xl font-black">
                  {SITE_CONTENT.raffle.heading}
                </h2>
              </div>
              <p className="text-sm font-extrabold tracking-wide text-slate-800">
                {SITE_CONTENT.raffle.subtext}
              </p>
            </div>
            <div className="pt-6">
              <button
                onClick={() => openDonationWithAmount(25)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-amber-500 bg-amber-400 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-xs transition hover:bg-amber-300 sm:w-auto"
              >
                Download / Support Fundraising Raffle
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section className="border-y border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <h2 className="inline-block border-b-4 border-red-600 pb-2 text-3xl font-black text-red-600">
            {SITE_CONTENT.sponsorsHeading}
          </h2>

          <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
            {SITE_CONTENT.sponsors.map((sponsor, idx) => (
              <div
                key={sponsor}
                className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-left shadow-2xs"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-600 text-xs font-black text-white">
                  {idx + 1}
                </span>
                <span className="font-bold text-slate-900">{sponsor}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mascot Split Showcase (Baseball & Softball) */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <img
              src="/images/legends_baseball.PNG"
              alt="Legends Travel Baseball Mascot"
              className="h-24 w-24 shrink-0 rounded-xl bg-black object-contain p-1 sm:h-28 sm:w-28"
            />
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-red-600">
                Travel Baseball
              </span>
              <h3 className="text-xl font-black text-slate-900">
                Legends Baseball
              </h3>
              <p className="mt-1 text-xs font-medium leading-relaxed text-slate-600 sm:text-sm">
                Developing high-level athletes in Polk County, FL for
                collegiate and professional opportunities.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <img
              src="/images/legends_softball.PNG"
              alt="Legends Travel Softball Mascot"
              className="h-24 w-24 shrink-0 rounded-xl bg-black object-contain p-1 sm:h-28 sm:w-28"
            />
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600">
                Travel Softball
              </span>
              <h3 className="text-xl font-black text-slate-900">
                Legends Softball
              </h3>
              <p className="mt-1 text-xs font-medium leading-relaxed text-slate-600 sm:text-sm">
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
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4">
              <Users className="h-6 w-6 text-red-600" />
              <h2 className="text-2xl font-black uppercase text-red-600">
                {SITE_CONTENT.coachesHeading}
              </h2>
            </div>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {SITE_CONTENT.coachesAndStaff.map((person) => (
                <li
                  key={person}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-red-600" />
                  <span>{person}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* College Commitments / Draft Picks */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4">
              <Award className="h-6 w-6 text-red-600" />
              <h2 className="text-2xl font-black text-red-600">
                {SITE_CONTENT.commitmentsHeading}
              </h2>
            </div>

            <div className="mt-6 space-y-2">
              {SITE_CONTENT.commitments.map((entry) => (
                <div
                  key={entry.year}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-sm"
                >
                  <span className="font-extrabold text-slate-600">
                    {entry.year}:
                  </span>
                  <span className="font-bold text-slate-900">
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
      <footer className="border-t border-slate-200 bg-slate-100 py-14">
        <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
            <img
              src="/images/legends_logo.JPG"
              alt="Legends Baseball Nation"
              className="mx-auto h-20 w-20 rounded-2xl border border-slate-200 object-cover shadow-xs"
            />
            <h3 className="mt-4 text-2xl font-black text-slate-900">
              {SITE_CONTENT.contactCard.name}
            </h3>
            <p className="text-xs font-extrabold uppercase tracking-wider text-red-600">
              Operations Director &amp; Head Coach
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <a
                href={`mailto:${SITE_CONTENT.contactCard.email}`}
                className="flex items-center justify-center gap-2 font-bold text-slate-800 hover:text-red-600"
              >
                <Mail className="h-4 w-4 text-red-600" />
                {SITE_CONTENT.contactCard.email}
              </a>

              <a
                href={SITE_CONTENT.contactCard.phoneHref}
                className="flex items-center justify-center gap-2 font-bold text-slate-800 hover:text-red-600"
              >
                <Phone className="h-4 w-4 text-red-600" />
                {SITE_CONTENT.contactCard.phoneDisplay}
              </a>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-6">
              <button
                onClick={() => openDonationWithAmount(50)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-md shadow-red-600/20 transition hover:bg-red-700"
              >
                <Heart className="h-4 w-4 fill-white" />
                Support Legends Program
              </button>
            </div>
          </div>

          <p className="mt-8 text-xs font-medium text-slate-500">
            © 2026 Legends Baseball &amp; Softball • Polk County, FL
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