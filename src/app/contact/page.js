'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, ShieldCheck, Clock, Send, CheckCircle2 } from 'lucide-react';
import { apiRequest } from '@/lib/api';
import { useSite } from '@/context/SiteContext';
import Reveal from '@/components/Reveal';
import { WhiteWatermarkLayer, DarkCircuitLayer } from '@/components/WatermarkBg';

const QUICK_SERVICES = [
  'Business Website',
  'E-Commerce Store',
  'Web App / CRM',
  'Mobile App',
  'Website Redesign',
  'Maintenance',
];

export default function ContactPage() {
  const { bootstrap } = useSite();
  const settings = bootstrap?.settings;

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Business Website',
    brief: '',
    company_website: '',
  });
  const startedAtRef = useRef(Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await apiRequest('/api/public/leads', {
        method: 'POST',
        body: { ...form, _startedAt: startedAtRef.current },
      });
      setResult(res);
      setForm({
        name: '',
        phone: '',
        email: '',
        service: 'Business Website',
        brief: '',
        company_website: '',
      });
      startedAtRef.current = Date.now();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <section className="relative overflow-hidden bg-dark-circuit-grid text-white py-12 sm:py-18 border-b-4 border-[#5CE614]">
        <DarkCircuitLayer />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-center sm:text-left mx-auto sm:mx-0">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#65F31B]">
              Quick Contact
            </p>
            <h1 className="mt-2 text-[1.95rem] leading-[1.15] font-extrabold text-white sm:text-5xl">
              Let’s Discuss Your Project
            </h1>
            <p className="mt-3 text-[13px] sm:text-base text-zinc-300">
              Drop your details below — takes under 20 seconds. Our team replies within 4 business
              hours.
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white-watermark py-12 sm:py-20">
        <WhiteWatermarkLayer />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <Reveal variant="slide-right" duration={700} className="lg:col-span-5 space-y-6">
              <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0A0A0A] text-[#65F31B] shrink-0">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500">Direct Email</div>
                    <div className="text-sm font-bold text-[#0A0A0A]">
                      {settings?.contactEmail || 'suraj@techayask.com'}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0A0A0A] text-[#65F31B] shrink-0">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500">Call / WhatsApp</div>
                    <div className="text-sm font-bold text-[#0A0A0A]">
                      {settings?.contactPhone || '+91 98765 43210'}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0A0A0A] text-[#65F31B] shrink-0">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500">Location</div>
                    <div className="text-sm font-bold text-[#0A0A0A]">
                      {settings?.headquarters || 'India — Serving Clients Worldwide'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border-2 border-[#5CE614] bg-[#0A0A0A] p-6 text-white space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#65F31B]">
                  <ShieldCheck className="h-4 w-4" /> Simple 3-Step Start
                </div>
                <ol className="list-decimal list-inside space-y-1.5 text-xs text-zinc-300">
                  <li>Quick 15-min call to understand your requirement.</li>
                  <li>Clear written quote in INR &amp; fixed timeline.</li>
                  <li>Kickoff with weekly live progress previews.</li>
                </ol>
              </div>
            </Reveal>

            <Reveal
              variant="slide-left"
              delay={120}
              duration={700}
              className="lg:col-span-7 rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-lg"
            >
              {result ? (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#5CE614]/20 text-[#2E8B00]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#0A0A0A]">Thank You!</h2>
                  <p className="mx-auto max-w-md text-sm text-zinc-600">{result.message}</p>
                  <div className="inline-block rounded-lg bg-[#0A0A0A] px-4 py-2 font-mono-code text-xs font-bold text-[#65F31B]">
                    Ref: {result.referenceId}
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => setResult(null)}
                      className="mt-3 rounded-lg border border-zinc-300 px-5 py-2 text-xs font-bold text-[#0A0A0A] hover:bg-zinc-100 cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-4">
                    <h2 className="text-xl font-extrabold text-[#0A0A0A]">
                      Request a Free Callback
                    </h2>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-3 py-1 text-xs font-bold text-[#65F31B]">
                      <Clock className="h-3.5 w-3.5" /> Replies in &lt; 4 hrs
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-700 mb-2">
                      Select Service
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_SERVICES.map((svc) => (
                        <button
                          key={svc}
                          type="button"
                          onClick={() => setForm({ ...form, service: svc })}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                            form.service === svc
                              ? 'bg-[#0A0A0A] text-[#65F31B]'
                              : 'border border-zinc-300 bg-zinc-50 text-zinc-700 hover:border-[#0A0A0A]'
                          }`}
                        >
                          {svc}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your Name *"
                      className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-3 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:bg-white focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="Phone / WhatsApp *"
                      className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-3 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Email (optional)"
                    className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-3 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:bg-white focus:outline-none"
                  />

                  <textarea
                    rows={2}
                    value={form.brief}
                    onChange={(e) => setForm({ ...form, brief: e.target.value })}
                    placeholder="Short project note (optional)"
                    className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:bg-white focus:outline-none"
                  />

                  {error && (
                    <p className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700">
                      {error}
                    </p>
                  )}

                  {/* Invisible anti-spam honeypot field — never visible to real visitors */}
                  <div
                    aria-hidden="true"
                    style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}
                  >
                    <label htmlFor="contact_company_website">Company Website</label>
                    <input
                      id="contact_company_website"
                      name="company_website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.company_website}
                      onChange={(e) => setForm({ ...form, company_website: e.target.value })}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full ta-lime-btn flex items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-extrabold shadow-lg shadow-[#5CE614]/25 disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? 'Sending...' : 'Get Free Quote & Callback'}
                  </button>

                  <p className="text-center text-[11px] text-zinc-500">
                    Your details are encrypted &amp; strictly private. Read our{' '}
                    <Link href="/privacy" className="font-semibold text-[#0A0A0A] underline hover:text-[#2E8B00]">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
