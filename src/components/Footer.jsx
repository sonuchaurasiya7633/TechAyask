'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, CheckCircle2, ArrowUpRight, Globe } from 'lucide-react';
import TechayaskLogo from './TechayaskLogo';
import { DarkCircuitLayer } from './WatermarkBg';

export default function Footer({ settings, onOpenConsultation }) {
  const email = settings?.contactEmail || 'suraj@techayask.com';
  const phone = settings?.contactPhone || '+91 98765 43210';
  const hq = settings?.headquarters || 'India — Serving Clients Worldwide';

  return (
    <footer className="relative overflow-hidden border-t-4 border-[#5CE614] bg-[#0A0A0A] text-white">
      <DarkCircuitLayer />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-6 sm:pt-16 sm:pb-10 lg:px-8">
        <div className="grid gap-9 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4 space-y-4 text-center lg:text-left">
            <Link href="/" className="inline-block">
              <TechayaskLogo dark showTagline size="md" />
            </Link>
            <p className="mx-auto lg:mx-0 max-w-sm text-[13px] sm:text-sm leading-relaxed text-zinc-400">
              Full-cycle web &amp; software engineering partner delivering high-converting websites,
              e-commerce stores, mobile apps, and custom software with 100% IP ownership.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-2">
              {['NDA Protected', '99.95% SLA', '100% IP Rights'].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1 rounded-full border border-[#5CE614]/35 bg-[#5CE614]/10 px-2.5 py-1 text-[11px] font-bold text-[#65F31B]"
                >
                  <CheckCircle2 className="h-3 w-3 shrink-0" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:gap-8 border-t border-white/10 pt-7 lg:border-0 lg:pt-0 lg:col-span-5">
            <div className="space-y-3.5">
              <h4 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#65F31B]">
                Services
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-400">
                <li>
                  <Link href="/services#web-platforms" className="hover:text-[#65F31B] transition-colors">
                    Business &amp; E-Commerce
                  </Link>
                </li>
                <li>
                  <Link href="/services#mobile-apps" className="hover:text-[#65F31B] transition-colors">
                    Mobile Applications
                  </Link>
                </li>
                <li>
                  <Link href="/services#custom-erp-crm" className="hover:text-[#65F31B] transition-colors">
                    Custom Web Apps
                  </Link>
                </li>
                <li>
                  <Link href="/services#ui-ux-design" className="hover:text-[#65F31B] transition-colors">
                    Redesign &amp; UI/UX
                  </Link>
                </li>
                <li>
                  <Link href="/services#cloud-devops" className="hover:text-[#65F31B] transition-colors">
                    Cloud &amp; Maintenance
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3.5">
              <h4 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#65F31B]">
                Company
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-400">
                <li>
                  <Link href="/" className="hover:text-[#65F31B] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-[#65F31B] transition-colors">
                    All Services
                  </Link>
                </li>
                <li>
                  <Link href="/work" className="hover:text-[#65F31B] transition-colors">
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[#65F31B] transition-colors">
                    About &amp; Team
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#65F31B] transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-[#65F31B] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-4">
              <h4 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#65F31B]">
                Direct Contact
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-300">
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#65F31B] shrink-0" />
                  <a href={`mailto:${email}`} className="truncate hover:text-[#65F31B] transition-colors">
                    {email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#65F31B] shrink-0" />
                  <span>{phone}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 text-[#65F31B] shrink-0" />
                  <span>www.techayask.com</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#65F31B] shrink-0 mt-0.5" />
                  <span className="text-zinc-400 leading-snug">{hq}</span>
                </li>
              </ul>
              <button
                type="button"
                onClick={() => onOpenConsultation()}
                className="w-full ta-lime-btn inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold transition-all cursor-pointer"
              >
                Schedule Consultation
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-zinc-400 sm:flex-row sm:text-left">
          <p className="italic font-medium text-white">
            Together We Build <span className="text-[#65F31B] font-bold">Better</span>
          </p>
          <p>
            © {new Date().getFullYear()} techAyask. All rights reserved. ·{' '}
            <Link href="/privacy" className="hover:text-[#65F31B] underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
