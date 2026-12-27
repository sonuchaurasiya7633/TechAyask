'use client';

import { useState } from 'react';
import { Calculator, ArrowRight, CheckCircle2, Shield } from 'lucide-react';
import { DarkCircuitLayer } from './WatermarkBg';
import Reveal from './Reveal';

const PROJECT_TYPES = [
  { id: 'web', label: 'Business / E-Commerce Website', baseCost: 25000, baseWeeks: 3 },
  { id: 'saas', label: 'Custom Web App (Next.js / MERN)', baseCost: 85000, baseWeeks: 7 },
  { id: 'mobile', label: 'iOS + Android Mobile App', baseCost: 120000, baseWeeks: 10 },
  { id: 'redesign', label: 'Website Redesign & Speed', baseCost: 18000, baseWeeks: 2 },
];

const ADDONS = [
  { id: 'cms', label: 'Custom Admin CMS Panel', cost: 12000, weeks: 1 },
  { id: 'payments', label: 'Razorpay / Stripe Payments', cost: 10000, weeks: 1 },
  { id: 'seo', label: 'Technical SEO & Analytics', cost: 8000, weeks: 1 },
  { id: 'ai_chat', label: 'AI Chatbot / Automation', cost: 25000, weeks: 2 },
  { id: 'cloud', label: 'Cloud Hosting & Maintenance', cost: 10000, weeks: 1 },
];

export default function ProjectEstimator({ onLockEstimate }) {
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [selectedAddons, setSelectedAddons] = useState(['cms', 'seo']);

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addonObjects = ADDONS.filter((a) => selectedAddons.includes(a.id));
  const minCost = selectedType.baseCost + addonObjects.reduce((s, a) => s + a.cost, 0);
  const maxCost = Math.round(minCost * 1.25);
  const totalWeeks = selectedType.baseWeeks + addonObjects.reduce((s, a) => s + a.weeks, 0);

  const handleProceed = () => {
    const summary = `Estimator: ${selectedType.label} (${
      addonObjects.map((a) => a.label).join(', ') || 'Core'
    }) — ₹${minCost.toLocaleString('en-IN')} to ₹${maxCost.toLocaleString('en-IN')} (~${totalWeeks} wks).`;

    onLockEstimate({
      service: selectedType.label,
      budget: `₹${minCost.toLocaleString('en-IN')} – ₹${maxCost.toLocaleString('en-IN')}`,
      timeline: totalWeeks <= 4 ? 'Immediate (< 1 Month)' : '1 – 3 Months',
      brief: summary,
    });
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border-2 border-[#5CE614]/40 bg-[#0A0A0A] p-5 sm:p-10 shadow-2xl text-white">
      <DarkCircuitLayer />

      <div className="relative grid gap-7 lg:gap-10 lg:grid-cols-12 items-start">
        <Reveal variant="slide-right" duration={700} className="lg:col-span-7 space-y-5 sm:space-y-6">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#5CE614]/40 bg-[#5CE614]/15 px-3 py-1 text-[11px] sm:text-xs font-bold text-[#65F31B]">
              <Calculator className="h-3.5 w-3.5" />
              Transparent Scope Estimator
            </span>
            <h3 className="mt-3 text-[1.5rem] leading-tight sm:text-3xl font-extrabold text-white">
              Estimate Your Build Timeline &amp; Budget Instantly
            </h3>
            <p className="mt-2 text-[13px] sm:text-sm text-zinc-400">
              No hidden agency fees. Pick your core project type and add-ons for a realistic INR
              range before we talk.
            </p>
          </div>

          <div>
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2.5 sm:mb-3">
              1. Select Core Solution
            </p>
            <div className="grid gap-2.5 sm:gap-3 sm:grid-cols-2">
              {PROJECT_TYPES.map((type) => {
                const active = selectedType.id === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`rounded-xl border px-3.5 py-3 sm:p-4 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#5CE614] bg-[#5CE614]/15 text-white shadow-lg shadow-[#5CE614]/10'
                        : 'border-white/15 bg-white/[0.03] text-zinc-300 hover:border-white/30'
                    }`}
                  >
                    <div className="text-[13px] sm:text-sm font-bold">{type.label}</div>
                    <div className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs text-zinc-400">
                      Starts ~{type.baseWeeks} weeks
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2.5 sm:mb-3">
              2. Include Add-On Modules
            </p>
            <div className="flex flex-wrap gap-2">
              {ADDONS.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-semibold transition-all cursor-pointer ${
                      checked
                        ? 'border-[#5CE614] bg-[#5CE614]/20 text-[#65F31B]'
                        : 'border-white/15 bg-white/[0.03] text-zinc-300 hover:border-white/30'
                    }`}
                  >
                    <CheckCircle2
                      className={`h-3.5 w-3.5 shrink-0 ${checked ? 'text-[#65F31B]' : 'text-zinc-500'}`}
                    />
                    {addon.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal
          variant="slide-left"
          delay={140}
          duration={700}
          className="lg:col-span-5 rounded-2xl border-2 border-[#5CE614] bg-white p-5 sm:p-7 space-y-5 sm:space-y-6 text-[#0A0A0A] shadow-xl"
        >
          <div className="flex items-center justify-between gap-2 border-b border-zinc-200 pb-3.5 sm:pb-4">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-zinc-500">
              Estimated Investment
            </span>
            <span className="rounded-full bg-[#0A0A0A] px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold text-[#65F31B] shrink-0">
              Milestone Ready
            </span>
          </div>

          <div>
            <div className="text-[1.45rem] sm:text-3xl font-extrabold text-[#0A0A0A] font-display tracking-tight">
              ₹{minCost.toLocaleString('en-IN')} – ₹{maxCost.toLocaleString('en-IN')}
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-[#2E8B00] font-bold">
              Estimated Delivery: {totalWeeks} – {totalWeeks + 2} Weeks
            </p>
          </div>

          <ul className="space-y-2.5 text-xs text-zinc-700 border-t border-zinc-200 pt-4">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#3EB905] shrink-0" />
              Dedicated full-stack &amp; UI/UX team
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#3EB905] shrink-0" />
              Weekly live staging builds &amp; clear milestones
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#3EB905] shrink-0" />
              30-day post-launch support &amp; 100% source code IP
            </li>
          </ul>

          <button
            type="button"
            onClick={handleProceed}
            className="w-full ta-lime-btn flex items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-extrabold shadow-lg shadow-[#5CE614]/25 transition-all cursor-pointer"
          >
            Get Detailed Written Proposal
            <ArrowRight className="h-4 w-4" />
          </button>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-500">
            <Shield className="h-3.5 w-3.5 text-[#0A0A0A]" />
            Protected by mutual NDA.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
