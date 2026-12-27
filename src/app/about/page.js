'use client';

import Link from 'next/link';
import {
  ShieldCheck,
  Code2,
  Eye,
  Award,
  CheckCircle2,
  ArrowUpRight,
  ArrowRight,
  Quote,
  Sparkles,
  Briefcase,
  Clock,
  Lock,
} from 'lucide-react';
import { TEAM_MEMBERS } from '@/data/companyData';
import { useSite } from '@/context/SiteContext';
import Reveal from '@/components/Reveal';
import { WhiteWatermarkLayer, DarkCircuitLayer } from '@/components/WatermarkBg';

const VALUES = [
  {
    icon: Eye,
    title: 'Clear Communication',
    desc: 'You talk directly with the people building your project — weekly live previews, honest timelines, and zero hidden charges.',
  },
  {
    icon: Code2,
    title: 'Clean, Maintainable Code',
    desc: 'Structured, fast-loading architecture that stays easy to update and scales cleanly as your business grows.',
  },
  {
    icon: ShieldCheck,
    title: 'Security by Default',
    desc: 'Input validation, encrypted credentials, SSL, and scheduled backups are standard on every build from day one.',
  },
  {
    icon: Award,
    title: 'Long-Term Support',
    desc: 'We stay available after launch for updates, maintenance, and new features whenever your business needs them.',
  },
];

const GUARANTEES = [
  '100% Source Code & Intellectual Property Ownership',
  'Signed Mutual NDA before sharing private workflows',
  'Direct repository access — zero vendor lock-in',
  'Weekly live staging links & transparent milestones',
  '30-day free post-launch support & bug-fix warranty',
  'Guaranteed direct response within 4 business hours',
];

export default function AboutPage() {
  const { bootstrap, openConsultation } = useSite();
  const allMembers = bootstrap?.teamMembers?.length ? bootstrap.teamMembers : TEAM_MEMBERS;

  const founder =
    allMembers.find(
      (m) =>
        m.tag?.trim().toLowerCase() === 'founder' ||
        m.name?.trim().toLowerCase() === 'sonu kumar'
    ) || TEAM_MEMBERS[0];

  const coreTeam = allMembers.filter((m) => m.name !== founder.name);

  return (
    <div>
      {/* 1. EXECUTIVE DARK HERO */}
      <section className="relative overflow-hidden bg-dark-circuit-grid text-white pt-12 pb-14 sm:pt-22 sm:pb-26 border-b-4 border-[#5CE614]">
        <DarkCircuitLayer />
        <div className="pointer-events-none absolute -top-24 right-1/4 h-[380px] w-[480px] rounded-full bg-[#5CE614]/12 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5 text-center sm:text-left mx-auto sm:mx-0">
            <div className="inline-flex items-center gap-3 animate-hero-1">
              <span className="h-px w-6 sm:w-8 bg-[#5CE614]" />
              <span className="font-mono-code text-[11px] font-bold uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#65F31B]">
                About techAyask
              </span>
              <span className="h-px w-6 bg-[#5CE614] sm:hidden" />
            </div>

            <h1 className="animate-hero-2 text-[1.95rem] font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              Built on Engineering Discipline.{' '}
              <span className="brand-gradient-text">Driven by Real Results.</span>
            </h1>

            <p className="animate-hero-3 max-w-2xl text-[13px] sm:text-base lg:text-lg leading-relaxed text-zinc-300">
              techAyask is a dedicated web and software engineering team helping businesses build
              high-trust digital products — from corporate websites and e-commerce stores to custom
              web applications and mobile apps.
            </p>
          </div>

          <div className="animate-hero-4 mt-9 sm:mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {[
              { icon: Lock, value: '100%', label: 'Code & IP Ownership' },
              { icon: Briefcase, value: 'End-to-End', label: 'Design, Build & Deploy' },
              { icon: Clock, value: '< 4 hrs', label: 'Direct Team Response' },
              { icon: ShieldCheck, value: '30 Days', label: 'Post-Launch Support' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/12 bg-white/[0.04] p-4 sm:p-5 text-center sm:text-left backdrop-blur-sm hover:border-[#5CE614]/50 transition-colors"
              >
                <item.icon className="h-5 w-5 text-[#65F31B] mx-auto sm:mx-0" />
                <div className="mt-2.5 sm:mt-3 text-lg sm:text-2xl font-extrabold text-white font-display">
                  {item.value}
                </div>
                <div className="mt-0.5 text-[11px] sm:text-xs text-zinc-400">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. DEDICATED FOUNDER SPOTLIGHT SECTION */}
      <section className="relative overflow-hidden bg-white-watermark py-14 sm:py-24 border-b border-zinc-200">
        <WhiteWatermarkLayer />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal
            variant="fade-up"
            className="max-w-2xl mb-8 sm:mb-12 text-center sm:text-left mx-auto sm:mx-0"
          >
            <p className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#65F31B]">
              <Sparkles className="h-3.5 w-3.5" />
              Founder’s Desk
            </p>
            <h2 className="mt-3 text-[1.75rem] leading-[1.18] font-extrabold text-[#0A0A0A] sm:text-4xl">
              Meet Our Founder
            </h2>
          </Reveal>

          <div className="grid gap-8 lg:grid-cols-12 items-stretch">
            <Reveal variant="slide-right" duration={700} className="lg:col-span-5 flex">
              <div className="relative w-full overflow-hidden rounded-3xl border-2 border-[#0A0A0A] bg-[#0A0A0A] text-white shadow-2xl flex flex-col justify-between">
                <DarkCircuitLayer />

                <div className="relative p-7 sm:p-8 flex flex-col items-center text-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5CE614] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0A0A0A]">
                    {founder.tag || 'Founder'}
                  </span>

                  <div className="mt-6 h-36 w-36 sm:h-40 sm:w-40 overflow-hidden rounded-full border-[4px] border-[#5CE614] ring-4 ring-white/10 bg-zinc-900 shadow-2xl">
                    <img
                      src={founder.image}
                      alt={founder.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  <h3 className="mt-5 text-2xl sm:text-3xl font-extrabold text-white">
                    {founder.name}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-[#65F31B]">
                    {founder.role}
                  </p>
                  <p className="mt-4 max-w-xs text-xs sm:text-sm leading-relaxed text-zinc-300">
                    {founder.bio}
                  </p>

                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {(founder.skills || ['Strategy', 'Full-Stack', 'Client Trust']).map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#5CE614]/35 bg-[#5CE614]/10 px-3 py-1 text-[11px] font-bold text-[#65F31B]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#65F31B]" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative border-t border-white/10 bg-white/[0.03] px-7 py-4 text-center text-xs italic text-zinc-400">
                  “Together We Build <span className="text-[#65F31B] font-bold">Better</span>.”
                </div>
              </div>
            </Reveal>

            <Reveal variant="slide-left" delay={120} duration={700} className="lg:col-span-7 flex">
              <div className="relative w-full rounded-3xl border border-zinc-200 bg-white p-7 sm:p-10 shadow-sm flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#5CE614]/15 text-[#2E8B00]">
                    <Quote className="h-6 w-6" />
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0A] leading-snug">
                    “Every business deserves software that feels dependable, loads fast, and
                    actually helps them grow.”
                  </h3>

                  <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-600">
                    <p>
                      We started <strong className="text-[#0A0A0A]">techAyask</strong> with a
                      simple belief: good technology should never feel complicated or opaque for the
                      business owner investing in it.
                    </p>
                    <p>
                      Whether we are building a company website, an e-commerce store, or a custom
                      web application, we focus on three things — clean design that earns immediate
                      customer trust, maintainable code that runs reliably, and honest communication
                      at every step.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3 pt-2">
                    {[
                      { title: 'Honest Scope', sub: 'Clear INR quote before kickoff' },
                      { title: 'Direct Access', sub: 'Speak directly with builders' },
                      { title: 'Built to Last', sub: 'Clean, scalable codebase' },
                    ].map((p) => (
                      <div
                        key={p.title}
                        className="rounded-xl border border-zinc-200 bg-zinc-50 p-3.5"
                      >
                        <div className="text-xs font-extrabold text-[#0A0A0A]">{p.title}</div>
                        <div className="mt-0.5 text-[11px] text-zinc-500">{p.sub}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-6">
                  <div>
                    <div className="text-base font-extrabold text-[#0A0A0A]">{founder.name}</div>
                    <div className="text-xs font-medium text-zinc-500">
                      Founder, techAyask · Build • Innovate • Grow
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openConsultation({ service: 'Founder Consultation' })}
                    className="ta-lime-btn inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-extrabold shadow-md shadow-[#5CE614]/20 transition-all cursor-pointer"
                  >
                    Start a Conversation <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. CORE LEADERSHIP & ENGINEERING TEAM */}
      <section className="relative overflow-hidden bg-zinc-50 py-14 sm:py-22 border-b border-zinc-200">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal variant="fade-up" className="max-w-2xl text-center sm:text-left mx-auto sm:mx-0">
            <p className="inline-block rounded-full bg-[#0A0A0A] px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#65F31B]">
              Core Leadership &amp; Engineering
            </p>
            <h2 className="mt-3 text-[1.75rem] leading-[1.18] font-extrabold text-[#0A0A0A] sm:text-4xl">
              The Team Driving Every Launch
            </h2>
            <p className="mt-2.5 text-[13px] sm:text-base text-zinc-600">
              Dedicated co-founders, designers, and developers working together from design to
              deployment.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {coreTeam.map((member, idx) => (
              <Reveal
                key={member._id || member.name}
                variant="spring-up"
                delay={idx * 90}
                duration={650}
                className="flex"
              >
                <article className="group relative w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#5CE614] hover:shadow-xl hover:shadow-[#5CE614]/10 flex flex-col justify-between">
                  <div className="h-1 w-full bg-gradient-to-r from-[#0A0A0A] via-[#5CE614] to-[#0A0A0A] opacity-80 group-hover:opacity-100 transition-opacity" />

                  <div className="p-5 sm:p-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="relative shrink-0">
                        <div className="h-[70px] w-[70px] sm:h-[78px] sm:w-[78px] overflow-hidden rounded-full ring-[2.5px] ring-[#5CE614] ring-offset-2 ring-offset-white bg-[#0A0A0A] shadow-md">
                          <img
                            src={member.image}
                            alt={member.name}
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-108"
                          />
                        </div>
                        <span className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#5CE614]" />
                      </div>

                      <div className="min-w-0">
                        <span className="inline-block rounded-md bg-[#0A0A0A] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#65F31B]">
                          {member.tag}
                        </span>
                        <h3 className="mt-1.5 truncate text-lg sm:text-xl font-extrabold text-[#0A0A0A] leading-tight">
                          {member.name}
                        </h3>
                        <p className="truncate text-xs font-semibold text-zinc-500">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed text-zinc-600">{member.bio}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 border-t border-zinc-100 bg-zinc-50/80 px-5 sm:px-6 py-3">
                    {(member.skills || []).slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-zinc-700 group-hover:border-[#5CE614]/60 group-hover:text-[#0A0A0A] transition-colors"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#5CE614]" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRINCIPLES & CLIENT GUARANTEES */}
      <section className="relative overflow-hidden bg-[#0A0A0A] text-white py-16 sm:py-24 border-b-4 border-[#5CE614]">
        <DarkCircuitLayer />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <Reveal variant="fade-up" className="text-center sm:text-left">
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#65F31B]">
                  How We Work
                </p>
                <h2 className="mt-2 text-[1.75rem] leading-[1.18] font-extrabold text-white sm:text-4xl">
                  Principles We Stand Behind
                </h2>
              </Reveal>

              <div className="grid gap-4 sm:grid-cols-2">
                {VALUES.map((v, idx) => (
                  <Reveal key={v.title} variant="flip-up" delay={idx * 85} duration={620} className="flex">
                    <div className="w-full rounded-2xl border border-white/12 bg-[#121316] p-5 space-y-2.5 hover:border-[#5CE614]/50 transition-colors">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5CE614]/15 text-[#65F31B]">
                        <v.icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-base font-extrabold text-white">{v.title}</h3>
                      <p className="text-xs sm:text-sm leading-relaxed text-zinc-400">{v.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal variant="slide-left" delay={140} duration={700} className="lg:col-span-5">
              <div className="rounded-3xl border-2 border-[#5CE614] bg-white p-6 sm:p-8 text-[#0A0A0A] shadow-2xl space-y-5">
                <span className="inline-block rounded-full bg-[#0A0A0A] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#65F31B]">
                  Written Commitment
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0A0A0A]">
                  Our Client Guarantees
                </h3>
                <ul className="space-y-3 text-xs sm:text-sm text-zinc-700">
                  {GUARANTEES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#3EB905] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => openConsultation()}
                  className="w-full ta-lime-btn inline-flex items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-extrabold shadow-lg shadow-[#5CE614]/20 cursor-pointer"
                >
                  Request a Free Quote <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. FINAL CTA */}
      <section className="relative overflow-hidden bg-white-watermark py-16 sm:py-20">
        <WhiteWatermarkLayer />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal variant="zoom-in" duration={650}>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0A0A0A]">
              Ready to Work With a Team You Can Count On?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-zinc-600">
              Explore our recent work or drop a quick 20-second inquiry to get a clear timeline and
              INR estimate.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => openConsultation()}
                className="ta-lime-btn inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold shadow-lg shadow-[#5CE614]/25 cursor-pointer"
              >
                Start Your Project <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                href="/work"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white px-7 py-3.5 text-sm font-bold text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors"
              >
                View Recent Work <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
