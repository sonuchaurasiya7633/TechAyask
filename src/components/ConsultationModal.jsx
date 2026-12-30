'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { X, CheckCircle2, Clock, Send, ShieldCheck } from 'lucide-react';
import { apiRequest } from '@/lib/api';

const QUICK_SERVICES = [
  'Business Website',
  'E-Commerce Store',
  'Web App / CRM',
  'Mobile App',
  'Website Redesign',
];

export default function ConsultationModal({ isOpen, onClose, initialContext }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Business Website',
    budget: '',
    timeline: '',
    brief: '',
    company_website: '',
  });
  const startedAtRef = useRef(Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    if (isOpen) {
      startedAtRef.current = Date.now();
      setError('');
      setSuccess(null);
      if (initialContext) {
        setForm((prev) => ({
          ...prev,
          service: initialContext.service || prev.service,
          budget: initialContext.budget || prev.budget,
          timeline: initialContext.timeline || prev.timeline,
          brief: initialContext.brief || prev.brief,
        }));
      }
    }
  }, [isOpen, initialContext]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await apiRequest('/api/public/leads', {
        method: 'POST',
        body: { ...form, _startedAt: startedAtRef.current },
      });
      setSuccess(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-md rounded-2xl border-2 border-[#5CE614] bg-white p-6 sm:p-7 shadow-2xl my-6 text-[#0A0A0A]">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3.5 top-3.5 rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-black cursor-pointer"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {success ? (
          <div className="py-5 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#5CE614]/20 text-[#2E8B00]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-extrabold text-[#0A0A0A]">Request Received!</h3>
            <p className="text-sm text-zinc-600">{success.message}</p>
            <div className="mx-auto inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] px-3.5 py-1.5 font-mono-code text-xs font-bold text-[#65F31B]">
              Ref: {success.referenceId}
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={onClose}
                className="ta-lime-btn rounded-xl px-6 py-2.5 text-sm font-extrabold cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-5 pr-6">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-3 py-1 text-[11px] font-bold text-[#65F31B]">
                <Clock className="h-3 w-3" /> Free 15-Min Call · Takes 20 Seconds
              </div>
              <h3 className="mt-2.5 text-xl sm:text-2xl font-extrabold text-[#0A0A0A]">
                Get a Free Project Quote
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1.5">
                  What do you need?
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_SERVICES.map((svc) => (
                    <button
                      key={svc}
                      type="button"
                      onClick={() => setForm({ ...form, service: svc })}
                      className={`rounded-full px-3 py-1 text-xs font-bold transition-all cursor-pointer ${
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

              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your Name *"
                className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:bg-white focus:outline-none"
              />
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Phone / WhatsApp Number *"
                className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:bg-white focus:outline-none"
              />
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email (optional)"
                className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:bg-white focus:outline-none"
              />
              <input
                type="text"
                value={form.brief}
                onChange={(e) => setForm({ ...form, brief: e.target.value })}
                placeholder="Short note (optional, e.g. e-commerce site in 3 weeks)"
                className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:bg-white focus:outline-none"
              />

              {error && (
                <p className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {error}
                </p>
              )}

              {/* Invisible anti-spam honeypot field */}
              <div
                aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}
              >
                <label htmlFor="modal_company_website">Company Website</label>
                <input
                  id="modal_company_website"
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
                className="w-full ta-lime-btn flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-extrabold shadow-lg shadow-[#5CE614]/25 disabled:opacity-60 transition-all cursor-pointer"
              >
                <Send className="h-4 w-4" />
                {submitting ? 'Sending...' : 'Request Free Callback'}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-500">
                <ShieldCheck className="h-3.5 w-3.5 text-[#2E8B00] shrink-0" />
                <span>
                  100% private.{' '}
                  <Link
                    href="/privacy"
                    onClick={onClose}
                    className="font-semibold text-[#0A0A0A] underline hover:text-[#2E8B00]"
                  >
                    Privacy Policy
                  </Link>
                </span>
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
