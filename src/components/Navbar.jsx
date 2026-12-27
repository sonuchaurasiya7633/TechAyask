'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/data/companyData';
import TechayaskLogo from './TechayaskLogo';

export default function Navbar({ onOpenConsultation }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  const navLinkClass = (href) => {
    const active = href === '/' ? pathname === '/' : pathname?.startsWith(href);
    return `text-sm font-semibold transition-colors ${
      active ? 'text-[#65F31B]' : 'text-zinc-300 hover:text-white'
    }`;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0A0A0A]/95 backdrop-blur-xl border-b-2 border-[#5CE614]">
      <div className="mx-auto flex h-16 sm:h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0 group scale-90 sm:scale-100 origin-left">
          <TechayaskLogo dark showTagline size="md" />
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          <Link href="/" className={navLinkClass('/')}>
            Home
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              href="/services"
              className={`inline-flex items-center gap-1 ${navLinkClass('/services')}`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
              />
            </Link>

            {servicesOpen && (
              <div className="absolute left-1/2 top-full pt-3 -translate-x-1/2 w-[560px]">
                <div className="rounded-2xl border border-[#5CE614]/35 bg-[#0D0E10] p-4 shadow-2xl">
                  <div className="grid grid-cols-2 gap-2">
                    {SERVICES.map((svc) => (
                      <Link
                        key={svc.id}
                        href={`/services#${svc.id}`}
                        onClick={() => setServicesOpen(false)}
                        className="rounded-xl p-3 transition-colors hover:bg-white/5 group"
                      >
                        <div className="text-sm font-semibold text-white group-hover:text-[#65F31B] transition-colors">
                          {svc.title}
                        </div>
                        <p className="mt-1 text-xs text-zinc-400 line-clamp-2">{svc.shortDesc}</p>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 px-2">
                    <span className="text-xs text-zinc-400">
                      Need guidance on the right architecture?
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setServicesOpen(false);
                        onOpenConsultation('Architecture Consultation');
                      }}
                      className="text-xs font-semibold text-[#65F31B] hover:underline cursor-pointer"
                    >
                      Talk to our Team →
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link href="/work" className={navLinkClass('/work')}>
            Case Studies
          </Link>
          <Link href="/about" className={navLinkClass('/about')}>
            About Us
          </Link>
          <Link href="/contact" className={navLinkClass('/contact')}>
            Contact
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenConsultation()}
            className="ta-lime-btn inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-bold shadow-lg shadow-[#5CE614]/20 transition-all cursor-pointer"
          >
            Book Free Consultation
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden rounded-lg border border-white/20 p-2 text-white hover:bg-white/10"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0A0A0A]/98 backdrop-blur-xl px-4 py-4 space-y-1.5 shadow-2xl">
          {[
            { href: '/', label: 'Home' },
            { href: '/services', label: 'Services' },
            { href: '/work', label: 'Case Studies' },
            { href: '/about', label: 'About Us' },
            { href: '/contact', label: 'Contact' },
          ].map((item) => {
            const active =
              item.href === '/' ? pathname === '/' : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors ${
                  active
                    ? 'bg-[#5CE614]/15 text-[#65F31B] border border-[#5CE614]/30'
                    : 'text-zinc-200 hover:bg-white/5 hover:text-[#65F31B]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenConsultation();
            }}
            className="mt-3 w-full ta-lime-btn inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-sm font-extrabold"
          >
            Book Free Consultation
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </header>
  );
}
