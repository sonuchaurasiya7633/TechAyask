'use client';

import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { WhiteWatermarkLayer, DarkCircuitLayer } from '@/components/WatermarkBg';
import Reveal from '@/components/Reveal';

export default function WorkPage() {
  const { bootstrap, openConsultation } = useSite();
  const caseStudies = bootstrap?.caseStudies || [];
  const industries = ['All', ...new Set(caseStudies.map((c) => c.industry))];
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [activeCase, setActiveCase] = useState(null);

  const filtered =
    selectedIndustry === 'All'
      ? caseStudies
      : caseStudies.filter((c) => c.industry === selectedIndustry);

  return (
    <div>
      <section className="relative overflow-hidden bg-dark-circuit-grid text-white py-12 sm:py-20 border-b-4 border-[#5CE614]">
        <DarkCircuitLayer />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-center sm:text-left mx-auto sm:mx-0">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#65F31B]">
              Portfolio &amp; Case Studies
            </p>
            <h1 className="mt-2 text-[1.9rem] leading-[1.15] font-extrabold text-white sm:text-5xl">
              Solutions Built for Real Business Needs
            </h1>
            <p className="mt-3.5 text-[13px] sm:text-base text-zinc-300">
              Explore how techAyask helps businesses modernize websites, streamline operations, and
              convert more customers online.
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white-watermark py-12 sm:py-24">
        <WhiteWatermarkLayer />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto no-scrollbar pb-1 sm:flex-wrap gap-2">
            {industries.map((ind) => (
              <button
                key={ind}
                type="button"
                onClick={() => setSelectedIndustry(ind)}
                className={`rounded-full px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  selectedIndustry === ind
                    ? 'bg-[#0A0A0A] text-[#65F31B] shadow-md'
                    : 'border border-zinc-300 bg-white text-zinc-700 hover:border-[#0A0A0A]'
                }`}
              >
                {ind}
              </button>
            ))}
          </div>

          <div className="mt-7 sm:mt-10 grid gap-5 sm:gap-6 md:grid-cols-2">
            {filtered.map((cs, idx) => (
              <Reveal
                key={cs._id || cs.slug}
                variant="zoom-up"
                delay={idx * 90}
                duration={650}
                className="flex"
              >
                <article className="w-full rounded-2xl border border-zinc-200 bg-white p-5 sm:p-8 shadow-sm flex flex-col justify-between hover:-translate-y-1 hover:border-[#5CE614] hover:shadow-lg transition-all">
                  <div>
                    {cs.image && (
                      <img
                        src={cs.image}
                        alt={cs.title}
                        className="mb-4 sm:mb-5 h-44 w-full rounded-xl object-cover border border-zinc-100"
                      />
                    )}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="rounded-full bg-[#0A0A0A] px-3 py-1 text-[11px] font-bold text-[#65F31B]">
                        {cs.industry} · {cs.category}
                      </span>
                      <span className="font-mono-code text-[11px] text-zinc-500">{cs.duration}</span>
                    </div>
                    <h2 className="mt-4 text-xl sm:text-2xl font-extrabold text-[#0A0A0A] leading-snug">
                      {cs.title}
                    </h2>
                    <p className="mt-1 text-xs font-semibold text-zinc-500">Client: {cs.client}</p>
                    <p className="mt-3 text-[13px] sm:text-sm leading-relaxed text-zinc-600">
                      {cs.summary}
                    </p>

                    <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3 sm:p-4 text-center">
                      {(cs.metrics || []).map((m) => (
                        <div key={m.label}>
                          <div className="text-sm sm:text-base font-extrabold text-[#0A0A0A]">
                            {m.value}
                          </div>
                          <div className="text-[11px] text-zinc-500">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-end border-t border-zinc-100 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveCase(cs)}
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-[#0A0A0A] hover:text-[#3AA806] cursor-pointer"
                    >
                      Read Full Case <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {activeCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-3xl rounded-2xl border-2 border-[#5CE614] bg-white p-6 sm:p-8 shadow-2xl my-8 space-y-6 text-[#0A0A0A]">
            <button
              type="button"
              onClick={() => setActiveCase(null)}
              className="absolute right-4 top-4 rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 hover:text-black cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div>
              <span className="rounded-full bg-[#0A0A0A] px-3 py-1 text-xs font-bold text-[#65F31B]">
                {activeCase.industry} · {activeCase.duration}
              </span>
              <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#0A0A0A]">
                {activeCase.title}
              </h3>
              <p className="mt-1 text-sm text-zinc-500">Client: {activeCase.client}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0A0A0A]">
                  The Business Challenge
                </h4>
                <p className="mt-2 text-sm text-zinc-700 leading-relaxed">{activeCase.challenge}</p>
              </div>
              <div className="rounded-xl border border-[#5CE614]/50 bg-[#5CE614]/10 p-4">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#226600]">
                  techAyask Engineering Solution
                </h4>
                <p className="mt-2 text-sm text-zinc-800 leading-relaxed">{activeCase.solution}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 rounded-xl bg-[#0A0A0A] p-4 text-white">
              {(activeCase.metrics || []).map((m) => (
                <div key={m.label} className="text-center">
                  <div className="text-lg sm:text-xl font-extrabold text-[#65F31B]">{m.value}</div>
                  <div className="text-xs text-zinc-300 mt-0.5">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 pt-2 border-t border-zinc-200">
              <button
                type="button"
                onClick={() => {
                  const title = activeCase.title;
                  setActiveCase(null);
                  openConsultation({
                    service: activeCase.category,
                    brief: `Interested in a similar solution to "${title}".`,
                  });
                }}
                className="ta-lime-btn rounded-lg px-5 py-2.5 text-sm font-extrabold cursor-pointer"
              >
                Build Something Similar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
