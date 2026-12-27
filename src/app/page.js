'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Globe,
  Smartphone,
  Layers,
  Cloud,
  Cpu,
  Palette,
  Star,
  ChevronDown,
  Lock,
  Activity,
  Award,
  Clock,
} from 'lucide-react';
import { SERVICES, INDUSTRIES, PROCESS_STEPS, FAQS } from '@/data/companyData';
import { useSite } from '@/context/SiteContext';
import ProjectEstimator from '@/components/ProjectEstimator';
import TeamSection from '@/components/TeamSection';
import TechStackMarquee from '@/components/TechStackMarquee';
import HeroVisual from '@/components/HeroVisual';
import Reveal from '@/components/Reveal';
import { WhiteWatermarkLayer, DarkCircuitLayer } from '@/components/WatermarkBg';

const ICON_MAP = { Globe, Smartphone, Layers, Cloud, Cpu, Palette };

export default function HomePage() {
  const { bootstrap, openConsultation } = useSite();
  const [activeIndustry, setActiveIndustry] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  const settings = bootstrap?.settings;
  const caseStudies = bootstrap?.caseStudies || [];
  const testimonials = bootstrap?.testimonials || [];
  const servicesList = bootstrap?.services?.length ? bootstrap.services : SERVICES;
  const teamMembers = bootstrap?.teamMembers;
  const stats = settings?.stats || {
    projectsDelivered: '100%',
    clientRetention: '24/7',
    uptimeSla: '< 4 hrs',
    avgResponseTime: 'NDA',
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-dark-circuit-grid text-white pt-14 pb-18 sm:pt-20 sm:pb-24">
        <DarkCircuitLayer />
        <div className="pointer-events-none absolute -top-24 right-1/4 h-[420px] w-[520px] rounded-full bg-[#5CE614]/12 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="flex flex-col items-start gap-2.5 animate-hero-1">
                <div className="inline-flex items-center gap-3">
                  <span className="h-px w-7 bg-[#5CE614]" />
                  <span className="flex items-center gap-2.5 font-mono-code text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-200">
                    <span>Build</span>
                    <span className="text-[#65F31B]">/</span>
                    <span>Innovate</span>
                    <span className="text-[#65F31B]">/</span>
                    <span>Grow</span>
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#65F31B] shadow-[0_0_8px_#65F31B]" />
                  <span>Trusted Full-Cycle Software Engineering Partner</span>
                </div>
              </div>

              <h1 className="animate-hero-2 text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                We build software that{' '}
                <span className="brand-gradient-text">ranks, converts</span> &amp; scales your
                business.
              </h1>

              <p className="animate-hero-3 max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed text-zinc-300">
                From business &amp; e-commerce websites to custom Next.js web apps, mobile apps, and
                workflow automation — techAyask delivers end-to-end digital solutions that drive
                real leads and real growth.
              </p>

              <div className="animate-hero-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => openConsultation()}
                  className="ta-lime-btn inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold shadow-xl shadow-[#5CE614]/25 transition-all cursor-pointer"
                >
                  Start your project
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href="/work"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-bold text-white hover:border-[#5CE614] hover:text-[#65F31B] transition-colors"
                >
                  View our work
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="animate-hero-5 grid grid-cols-2 gap-5 pt-6 sm:grid-cols-4 border-t border-white/15">
                {[
                  { value: stats.projectsDelivered, label: 'Code Ownership' },
                  { value: stats.clientRetention, label: 'Dedicated Support' },
                  { value: stats.uptimeSla, label: 'Response Time' },
                  { value: stats.avgResponseTime, label: 'Client Privacy' },
                ].map((m) => (
                  <div key={m.label}>
                    <div className="text-xl sm:text-2xl font-extrabold text-[#65F31B] font-display">
                      {m.value}
                    </div>
                    <div className="mt-0.5 text-[11px] text-zinc-400">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 animate-hero-3">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ELECTRIC LIME TRUST STRIP */}
      <section className="bg-[#5CE614] text-[#0A0A0A] border-y border-black/15">
        <div className="mx-auto max-w-7xl px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 lg:justify-between">
            {[
              { icon: ShieldCheck, text: 'Mutual NDA & 100% IP' },
              { icon: Activity, text: '99.95% Uptime SLA' },
              { icon: Award, text: 'Dedicated Team' },
              { icon: Clock, text: 'On-Time Delivery' },
              { icon: Lock, text: 'OWASP Secure Code' },
            ].map((item, idx) => (
              <Reveal key={item.text} variant="slide-left" delay={idx * 70} duration={500}>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.08] px-3 py-1.5 text-[11px] sm:text-xs font-extrabold whitespace-nowrap lg:bg-transparent lg:px-0 lg:py-0">
                  <item.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                  <span>{item.text}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES */}
      <section className="relative overflow-hidden bg-white-watermark py-20 sm:py-24">
        <WhiteWatermarkLayer />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="inline-block rounded-full bg-[#0A0A0A] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#65F31B]">
                End-to-End Capabilities
              </p>
              <h2 className="mt-3 text-3xl font-extrabold text-[#0A0A0A] sm:text-4xl">
                Software &amp; Web Engineering Built for Growth
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0A0A0A] hover:text-[#3AA806] transition-colors"
            >
              View Full Service Catalog <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {servicesList.map((svc, idx) => {
              const Icon = ICON_MAP[svc.icon] || Globe;
              return (
                <Reveal
                  key={svc._id || svc.slug || svc.id}
                  variant="zoom-up"
                  delay={idx * 85}
                  duration={650}
                  className="flex"
                >
                  <div className="group w-full rounded-2xl border border-zinc-200 bg-white/95 p-6 shadow-sm transition-all duration-200 hover:-translate-y-1.5 hover:border-[#5CE614] hover:shadow-xl hover:shadow-black/5 flex flex-col justify-between">
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A0A0A] text-[#65F31B] group-hover:bg-[#5CE614] group-hover:text-[#0A0A0A] transition-colors">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-5 text-lg font-extrabold text-[#0A0A0A]">{svc.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600">{svc.shortDesc}</p>
                      <ul className="mt-4 space-y-1.5 border-t border-zinc-100 pt-4 text-xs text-zinc-700">
                        {(svc.deliverables || []).slice(0, 3).map((d) => (
                          <li key={d} className="flex items-center gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#3EB905] shrink-0" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex items-center justify-between pt-2 text-xs">
                      <span className="font-mono-code text-zinc-500">Typical: {svc.timeline}</span>
                      <button
                        type="button"
                        onClick={() => openConsultation({ service: svc.title })}
                        className="inline-flex items-center gap-1 font-bold text-[#0A0A0A] hover:text-[#3AA806] cursor-pointer"
                      >
                        Discuss <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE PROJECT ESTIMATOR */}
      <section className="relative bg-zinc-50 py-12 sm:py-16 border-y border-zinc-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectEstimator onLockEstimate={(ctx) => openConsultation(ctx)} />
        </div>
      </section>

      {/* 5. FEATURED CASE STUDIES */}
      <section className="relative overflow-hidden bg-white-watermark py-20 sm:py-24">
        <WhiteWatermarkLayer />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="inline-block rounded-full bg-[#0A0A0A] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#65F31B]">
                Recent Work
              </p>
              <h2 className="mt-3 text-3xl font-extrabold text-[#0A0A0A] sm:text-4xl">
                Solutions Built for Real Business Needs
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0A0A0A] hover:text-[#3AA806]"
            >
              All Case Studies <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {caseStudies.slice(0, 3).map((cs, idx) => (
              <Reveal
                key={cs._id || cs.slug}
                variant="clip-up"
                delay={idx * 110}
                duration={700}
                className="flex"
              >
                <div className="w-full flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm hover:-translate-y-1 hover:border-[#5CE614] hover:shadow-lg transition-all">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="rounded-full bg-[#0A0A0A] px-3 py-1 font-bold text-[#65F31B]">
                        {cs.industry}
                      </span>
                      <span className="font-mono-code text-zinc-500">{cs.duration}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-extrabold text-[#0A0A0A] leading-snug">
                      {cs.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-zinc-500">Client: {cs.client}</p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">{cs.summary}</p>

                    <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-3">
                      {(cs.metrics || []).slice(0, 3).map((m) => (
                        <div key={m.label}>
                          <div className="text-xs sm:text-sm font-extrabold text-[#0A0A0A]">
                            {m.value}
                          </div>
                          <div className="text-[10px] text-zinc-500 leading-tight mt-0.5">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INDUSTRY SOLUTIONS */}
      <section className="relative overflow-hidden bg-[#0A0A0A] text-white py-20 sm:py-24 border-y-4 border-[#5CE614]">
        <DarkCircuitLayer />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#65F31B]">
              Domain Expertise
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
              Tailored Architecture Across High-Growth Industries
            </h2>
          </div>

          <Reveal
            variant="blur-in"
            duration={700}
            className="mt-8 sm:mt-10 grid gap-6 lg:gap-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-4 flex overflow-x-auto no-scrollbar pb-1 gap-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {INDUSTRIES.map((ind, idx) => (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => setActiveIndustry(idx)}
                  className={`flex items-center justify-between gap-2 rounded-xl px-4 py-2.5 lg:py-3.5 text-left text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 lg:w-full transition-all cursor-pointer ${
                    activeIndustry === idx
                      ? 'ta-lime-btn shadow-lg shadow-[#5CE614]/20'
                      : 'border border-white/15 bg-white/[0.03] text-zinc-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span>{ind.name}</span>
                  <ArrowRight className="h-4 w-4 hidden lg:block" />
                </button>
              ))}
            </div>

            <div
              key={INDUSTRIES[activeIndustry].id}
              className="animate-tab-swap lg:col-span-8 rounded-2xl border border-[#5CE614]/35 bg-[#121316] p-5 sm:p-8 lg:p-10 flex flex-col justify-between"
            >
              <div>
                <span className="rounded-full border border-[#5CE614]/40 bg-[#5CE614]/15 px-3 py-1 text-xs font-bold text-[#65F31B]">
                  {INDUSTRIES[activeIndustry].name}
                </span>
                <h3 className="mt-4 text-2xl font-extrabold text-white">
                  {INDUSTRIES[activeIndustry].headline}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-300">
                  {INDUSTRIES[activeIndustry].description}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {INDUSTRIES[activeIndustry].outcomes.map((o) => (
                    <div
                      key={o}
                      className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-xs font-medium text-zinc-200 flex items-start gap-2"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#65F31B] shrink-0 mt-0.5" />
                      <span>{o}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-zinc-400">
                  Want to discuss a tailored solution for {INDUSTRIES[activeIndustry].name}?
                </span>
                <button
                  type="button"
                  onClick={() =>
                    openConsultation({ service: `${INDUSTRIES[activeIndustry].name} Software` })
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#5CE614] px-4 py-2 text-xs font-extrabold text-[#0A0A0A] hover:brightness-110 transition-all cursor-pointer"
                >
                  Request Private Walkthrough <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. PROCESS STEPS */}
      <section className="relative overflow-hidden bg-white-watermark py-20 sm:py-24">
        <WhiteWatermarkLayer />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="inline-block rounded-full bg-[#0A0A0A] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#65F31B]">
              Clear Process
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#0A0A0A] sm:text-4xl">
              How We Take Your Project From Idea to Launch
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((p, idx) => (
              <Reveal key={p.step} variant="flip-up" delay={idx * 95} duration={680} className="flex">
                <div className="w-full rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm flex flex-col justify-between hover:-translate-y-1 hover:border-[#5CE614] transition-all">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-code text-2xl font-extrabold text-[#0A0A0A]">
                        {p.step}
                      </span>
                      <span className="rounded-md bg-[#5CE614]/20 px-2 py-0.5 text-[11px] font-bold text-[#256D00]">
                        {p.duration}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-extrabold text-[#0A0A0A]">{p.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600">{p.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7.5 THE STACK WE BUILD ON */}
      <TechStackMarquee />

      {/* 8. MEET OUR DEDICATED TEAM */}
      <TeamSection members={teamMembers} />

      {/* 9. CLIENT FEEDBACK */}
      <section className="relative overflow-hidden bg-[#0A0A0A] text-white py-20 sm:py-24">
        <DarkCircuitLayer />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#65F31B]">
              Client Feedback
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
              What Our Clients Say About Working With Us
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {testimonials.map((t, idx) => (
              <Reveal
                key={t._id || t.name}
                variant={idx % 2 === 0 ? 'slide-right' : 'slide-left'}
                delay={idx * 100}
                duration={700}
                className="flex"
              >
                <div className="w-full rounded-2xl border border-white/15 bg-[#121316] p-6 sm:p-7 flex flex-col justify-between hover:border-[#5CE614]/50 transition-colors">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1 text-[#65F31B]">
                        {Array.from({ length: t.rating || 5 }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#5CE614]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#65F31B]">
                        <CheckCircle2 className="h-3 w-3" />
                        Verified Client
                      </span>
                    </div>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-200">
                      “{t.quote}”
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <div>
                      <div className="text-sm font-bold text-white">{t.name}</div>
                      <div className="text-xs text-zinc-400">
                        {t.role}, {t.company} · {t.location}
                      </div>
                    </div>
                    <span className="rounded-md bg-white/10 px-2.5 py-1 text-[11px] text-zinc-200">
                      {t.projectType}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQS & FINAL CTA */}
      <section className="relative overflow-hidden bg-white-watermark py-20 sm:py-24">
        <WhiteWatermarkLayer />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="inline-block rounded-full bg-[#0A0A0A] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#65F31B]">
              Clarity &amp; Transparency
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#0A0A0A] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <Reveal key={item.q} variant="fade-up" delay={i * 75} duration={550}>
                  <div className="rounded-2xl border border-zinc-200 bg-white overflow-hidden shadow-sm">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left text-sm sm:text-base font-bold text-[#0A0A0A] hover:bg-zinc-50 cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#0A0A0A] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="animate-tab-swap px-5 sm:px-6 pb-5 text-sm leading-relaxed text-zinc-600 border-t border-zinc-100 pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <div className="relative mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal variant="zoom-in" duration={750}>
            <div className="relative overflow-hidden rounded-3xl border-2 border-[#5CE614] bg-[#0A0A0A] p-8 sm:p-14 text-center text-white shadow-2xl">
              <DarkCircuitLayer />
              <div className="relative">
                <h2 className="mx-auto max-w-3xl text-2xl sm:text-4xl font-extrabold text-white">
                  Have a Project in Mind? Let’s Build It Together.
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-zinc-300">
                  Book a quick 20-minute call with our team. We’ll understand your requirements and
                  send a clear plan with timeline and transparent pricing.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => openConsultation()}
                    className="ta-lime-btn inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-extrabold shadow-xl shadow-[#5CE614]/25 transition-all cursor-pointer"
                  >
                    Book Free Call
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-bold text-white hover:border-[#5CE614] hover:text-[#65F31B] transition-colors"
                  >
                    Contact Our Team
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
