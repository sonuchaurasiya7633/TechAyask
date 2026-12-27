'use client';

import { CheckCircle2, ArrowUpRight, Shield, Users, Zap } from 'lucide-react';
import { SERVICES } from '@/data/companyData';
import { useSite } from '@/context/SiteContext';
import { WhiteWatermarkLayer, DarkCircuitLayer } from '@/components/WatermarkBg';
import Reveal from '@/components/Reveal';

const ENGAGEMENT_MODELS = [
  {
    icon: Shield,
    name: 'Fixed-Scope Milestone Build',
    bestFor: 'Business websites, e-commerce & custom portals',
    points: [
      'Locked specification, timeline & milestone pricing in INR',
      'Pay only as each verified milestone is approved',
      'Includes 30-day post-launch warranty',
    ],
  },
  {
    icon: Users,
    name: 'Dedicated Engineering Team',
    bestFor: 'Scaling SaaS products & continuous roadmaps',
    points: [
      'Senior Next.js / Full-Stack / UI-UX engineers',
      'Direct WhatsApp/Slack & weekly live demos',
      'Flexible monthly engagement with zero hiring overhead',
    ],
  },
  {
    icon: Zap,
    name: 'Rapid Website & MVP Sprint',
    bestFor: 'Founders launching fast or redesigning legacy sites',
    points: [
      'Clickable design in Week 1, live site in 2–5 weeks',
      'Clean scalable codebase — never throwaway templates',
      'Full SEO, speed optimization & analytics included',
    ],
  },
];

export default function ServicesPage() {
  const { bootstrap, openConsultation } = useSite();
  const servicesList = bootstrap?.services?.length ? bootstrap.services : SERVICES;

  return (
    <div>
      <section className="relative overflow-hidden bg-dark-circuit-grid text-white py-12 sm:py-20 border-b-4 border-[#5CE614]">
        <DarkCircuitLayer />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-center sm:text-left mx-auto sm:mx-0">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#65F31B]">
              Services &amp; Engineering Models
            </p>
            <h1 className="mt-2 text-[1.9rem] leading-[1.15] font-extrabold text-white sm:text-5xl">
              Full-Stack Web &amp; Software Services Engineered to Scale
            </h1>
            <p className="mt-3.5 text-[13px] sm:text-base text-zinc-300 leading-relaxed">
              From high-converting business &amp; e-commerce websites to custom web applications and
              ongoing maintenance — every project follows strict quality and transparency standards.
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white-watermark py-12 sm:py-24">
        <WhiteWatermarkLayer />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-5 sm:space-y-6">
            {servicesList.map((svc, idx) => (
              <Reveal
                key={svc._id || svc.slug || svc.id}
                variant={idx % 2 === 0 ? 'slide-right' : 'slide-left'}
                delay={idx * 70}
                duration={650}
              >
                <div
                  id={svc.slug || svc.id}
                  className="scroll-mt-24 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-8 shadow-sm hover:border-[#5CE614] transition-colors grid gap-6 lg:gap-8 lg:grid-cols-12 items-start"
                >
                  <div className="lg:col-span-7 space-y-3">
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-3 py-1 text-[11px] sm:text-xs font-mono-code font-bold text-[#65F31B]">
                      <span>0{idx + 1}</span>
                      <span>/</span>
                      <span>Typical Delivery: {svc.timeline}</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A0A0A] leading-snug">
                      {svc.title}
                    </h2>
                    <p className="text-[13px] sm:text-base leading-relaxed text-zinc-600">
                      {svc.description}
                    </p>
                    <p className="text-xs text-zinc-500 pt-1">
                      <strong className="text-[#0A0A0A]">Ideal for:</strong> {svc.idealFor}
                    </p>
                  </div>

                  <div className="lg:col-span-5 rounded-xl border border-zinc-200 bg-zinc-50 p-4 sm:p-5 space-y-4">
                    <div className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-zinc-500">
                      Key Deliverables
                    </div>
                    <ul className="space-y-2 text-[13px] sm:text-sm text-zinc-800">
                      {(svc.deliverables || []).map((d) => (
                        <li key={d} className="flex items-start gap-2.5">
                          <CheckCircle2 className="h-4 w-4 text-[#3EB905] shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => openConsultation({ service: svc.title })}
                      className="w-full ta-lime-btn inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-extrabold transition-all cursor-pointer"
                    >
                      Request Proposal <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 sm:mt-20">
            <div className="text-center sm:text-left">
              <h2 className="text-[1.7rem] sm:text-3xl font-extrabold text-[#0A0A0A]">
                Flexible Engagement Models
              </h2>
              <p className="mt-2 text-[13px] sm:text-sm text-zinc-600">
                Choose the collaboration model that fits your budget, timeline, and goals.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {ENGAGEMENT_MODELS.map((m) => (
                <div
                  key={m.name}
                  className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm flex flex-col justify-between hover:border-[#5CE614] transition-colors"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A0A0A] text-[#65F31B]">
                      <m.icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-extrabold text-[#0A0A0A]">{m.name}</h3>
                    <p className="mt-1 text-xs font-bold text-[#2E8B00]">{m.bestFor}</p>
                    <ul className="mt-4 space-y-2 text-sm text-zinc-700">
                      {m.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-[#3EB905] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => openConsultation({ service: m.name })}
                    className="mt-6 w-full rounded-lg bg-[#0A0A0A] py-2.5 text-xs font-bold text-[#65F31B] hover:bg-zinc-900 transition-colors cursor-pointer"
                  >
                    Discuss This Model
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
