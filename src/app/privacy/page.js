'use client';

import Link from 'next/link';
import { ShieldCheck, Lock, EyeOff, FileCheck2, Mail, ArrowLeft } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { DarkCircuitLayer, WhiteWatermarkLayer } from '@/components/WatermarkBg';

const SECTIONS = [
  {
    icon: FileCheck2,
    title: '1. Information We Collect',
    body: [
      'We only collect the information you voluntarily submit through our Contact or Free Quote forms — specifically your name, phone/WhatsApp number, optional email address, selected service, and short project note.',
      'We do not collect sensitive personal financial data, government IDs, or payment card details on this public website.',
    ],
  },
  {
    icon: Lock,
    title: '2. How We Use Your Information',
    body: [
      'Your contact details are used solely to respond to your project inquiry, share a written scope/timeline estimate in INR, and communicate during active project delivery.',
      'We never sell, rent, trade, or share your phone number, email, or project details with third-party marketers or lead brokers.',
    ],
  },
  {
    icon: ShieldCheck,
    title: '3. Security, Encryption & NDA Confidentiality',
    body: [
      'All connections to techayask.com are encrypted using HTTPS/TLS with strict HSTS and modern browser security headers. Submitted inquiries are stored securely in access-controlled cloud databases with strict role-based admin authentication.',
      'All proprietary business ideas, workflows, and project specifications shared with techAyask are treated as strictly confidential, and we sign a Mutual Non-Disclosure Agreement (NDA) upon request before any technical discovery call.',
    ],
  },
  {
    icon: EyeOff,
    title: '4. Cookies & Tracking Policy',
    body: [
      'We do not run invasive third-party advertising trackers or cross-site behavioral profiling cookies on public visitors.',
      'Strictly necessary session cookies (HttpOnly, Secure, SameSite=Strict) are used exclusively for authorized internal administration.',
    ],
  },
  {
    icon: Mail,
    title: '5. Your Data Rights (DPDP & Global Standards)',
    body: [
      'You have the right to request access to, correction of, or permanent deletion of any inquiry details you have submitted to us at any time.',
      'To request immediate removal of your contact record from our system, simply email us directly and we will complete your request within 48 hours.',
    ],
  },
];

export default function PrivacyPage() {
  const { bootstrap } = useSite();
  const email = bootstrap?.settings?.contactEmail || 'suraj@techayask.com';

  return (
    <div>
      <section className="relative overflow-hidden bg-dark-circuit-grid text-white py-12 sm:py-18 border-b-4 border-[#5CE614]">
        <DarkCircuitLayer />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#65F31B]">
            Security &amp; Confidentiality
          </p>
          <h1 className="mt-2 text-[1.9rem] leading-tight font-extrabold text-white sm:text-5xl">
            Privacy &amp; Data Protection Policy
          </h1>
          <p className="mt-3 text-[13px] sm:text-base text-zinc-300">
            Last updated: December 2026 · Applies to https://techayask.com and all client
            communications with techAyask.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white-watermark py-12 sm:py-20">
        <WhiteWatermarkLayer />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-5">
          {SECTIONS.map((sec) => (
            <article
              key={sec.title}
              className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-7 shadow-sm space-y-3"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A0A0A] text-[#65F31B] shrink-0">
                  <sec.icon className="h-5 w-5" />
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#0A0A0A]">{sec.title}</h2>
              </div>
              <div className="space-y-2.5 text-[13px] sm:text-sm leading-relaxed text-zinc-600">
                {sec.body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </article>
          ))}

          <div className="rounded-2xl border-2 border-[#5CE614] bg-[#0A0A0A] p-6 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#65F31B]">
                Privacy &amp; Security Contact
              </div>
              <p className="mt-1 text-sm text-zinc-300">
                Questions or data deletion requests? Write to{' '}
                <a href={`mailto:${email}`} className="font-bold text-white underline hover:text-[#65F31B]">
                  {email}
                </a>
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-bold text-white hover:border-[#5CE614] hover:text-[#65F31B] transition-colors shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
