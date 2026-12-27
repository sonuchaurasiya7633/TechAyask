'use client';

import { Layers, Smartphone, UserCog, Bot, Cloud, Search } from 'lucide-react';
import Reveal from './Reveal';
import { WhiteWatermarkLayer } from './WatermarkBg';

function BrandIcon({ id }) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
          <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
          <circle cx="12" cy="12" r="10.5" fill="#000000" />
          <path d="M8.5 16V8.5L16.5 18.2M15.2 8.5V13.2" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'vuejs':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
          <path d="M2 4H6.5L12 13.5L17.5 4H22L12 21L2 4Z" fill="#41B883" />
          <path d="M6.5 4H10L12 7.5L14 4H17.5L12 13.5L6.5 4Z" fill="#35495E" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
          <path d="M12 2L20.5 7V17L12 22L3.5 17V7L12 2Z" fill="#539E43" />
          <text x="12" y="14.5" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="800" fontFamily="sans-serif">JS</text>
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
          <path d="M12.3 2.5C12.3 2.5 17 7.6 17 13.2C17 16.9 14.7 19.3 12.6 20.6L12 22L11.4 20.6C9.3 19.3 7 16.9 7 13.2C7 7.6 11.7 2.5 11.7 2.5H12.3Z" fill="#47A248" />
          <path d="M12 5V20.5" stroke="#B8E9B9" strokeWidth="1.1" />
        </svg>
      );
    case 'postgres':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
          <circle cx="12" cy="12" r="10" fill="#336791" />
          <text x="12" y="15" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800" fontFamily="sans-serif">PG</text>
        </svg>
      );
    case 'flutter':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
          <path d="M14.2 2L4 12.2L7.2 15.4L20.6 2H14.2Z" fill="#47C5FB" />
          <path d="M14.2 11.5L9 16.7L12.2 19.9L20.6 11.5H14.2Z" fill="#00569E" />
          <path d="M9 16.7L12.2 19.9L14.3 22H20.6L14.2 15.6L9 16.7Z" fill="#00B5F8" />
        </svg>
      );
    case 'js':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <text x="13" y="18" textAnchor="middle" fill="#000000" fontSize="11" fontWeight="900" fontFamily="sans-serif">JS</text>
        </svg>
      );
    case 'laravel':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
          <path d="M4 7L9 4.5L14 7V13L9 15.5L4 13V7Z" stroke="#FF2D20" strokeWidth="1.6" />
          <path d="M14 10L18.5 7.8L21 9.5V15L14 18.5L9 15.5" stroke="#FF2D20" strokeWidth="1.6" />
        </svg>
      );
    case 'wordpress':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
          <circle cx="12" cy="12" r="10" fill="#21759B" />
          <text x="12" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="serif">W</text>
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 28 20" className="h-5 w-6 shrink-0">
          <ellipse cx="14" cy="10" rx="13" ry="8.5" fill="#777BB4" />
          <text x="14" y="13" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800" fontFamily="sans-serif">php</text>
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
          <rect x="2" y="4" width="20" height="16" rx="4" fill="#00758F" />
          <text x="12" y="14.5" textAnchor="middle" fill="#F29111" fontSize="7.2" fontWeight="800" fontFamily="sans-serif">SQL</text>
        </svg>
      );
    case 'shopify':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
          <path d="M5 7L7 4H17L19 7V20C19 21 18.2 21.5 17.2 21.5H6.8C5.8 21.5 5 21 5 20V7Z" fill="#95BF47" />
          <text x="12" y="16.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900" fontFamily="sans-serif">S</text>
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
          <path d="M12 6C9.3 6 7.7 7.3 7 10C8 8.7 9.2 8.2 10.5 8.5C11.3 8.7 11.8 9.3 12.4 9.9C13.4 10.9 14.5 12 17 12C19.7 12 21.3 10.7 22 8C21 9.3 19.8 9.8 18.5 9.5C17.7 9.3 17.2 8.7 16.6 8.1C15.6 7.1 14.5 6 12 6ZM7 12C4.3 12 2.7 13.3 2 16C3 14.7 4.2 14.2 5.5 14.5C6.3 14.7 6.8 15.3 7.4 15.9C8.4 16.9 9.5 18 12 18C14.7 18 16.3 16.7 17 14C16 15.3 14.8 15.8 13.5 15.5C12.7 15.3 12.2 14.7 11.6 14.1C10.6 13.1 9.5 12 7 12Z" fill="#06B6D4" />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
          <rect x="6" y="2" width="6" height="6.5" rx="3" fill="#F24E1E" />
          <rect x="12" y="2" width="6" height="6.5" rx="3" fill="#FF7262" />
          <rect x="6" y="8.5" width="6" height="6.5" rx="3" fill="#A259FF" />
          <circle cx="15" cy="11.75" r="3.2" fill="#1ABCFE" />
          <rect x="6" y="15" width="6" height="6.5" rx="3" fill="#0ACF83" />
        </svg>
      );
    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
          <path d="M5 18L8 4L12.5 11.5L15.5 7.5L19 18L12 22L5 18Z" fill="#FFA000" />
          <path d="M5 18L12.5 11.5L19 18L12 22L5 18Z" fill="#FFCA28" />
        </svg>
      );
    case 'uiux':
      return <Layers className="h-4 w-4 text-zinc-700 shrink-0" />;
    case 'mobile':
      return <Smartphone className="h-4 w-4 text-[#0A0A0A] shrink-0" />;
    case 'crm':
      return <UserCog className="h-4 w-4 text-[#0A0A0A] shrink-0" />;
    case 'ai':
      return <Bot className="h-4 w-4 text-[#FF8C21] shrink-0" />;
    case 'cloud':
      return <Cloud className="h-4 w-4 text-zinc-600 shrink-0" />;
    case 'seo':
      return <Search className="h-4 w-4 text-[#16A34A] shrink-0" />;
    default:
      return null;
  }
}

const ROW_1 = [
  { id: 'react', label: 'React' },
  { id: 'nextjs', label: 'Next.js' },
  { id: 'vuejs', label: 'Vue.js' },
  { id: 'nodejs', label: 'Node.js' },
  { id: 'mongodb', label: 'MongoDB' },
  { id: 'postgres', label: 'PostgreSQL' },
  { id: 'flutter', label: 'Flutter' },
  { id: 'js', label: 'JavaScript' },
];

const ROW_2 = [
  { id: 'laravel', label: 'Laravel' },
  { id: 'wordpress', label: 'WordPress' },
  { id: 'php', label: 'PHP' },
  { id: 'mysql', label: 'MySQL' },
  { id: 'shopify', label: 'Shopify' },
  { id: 'tailwind', label: 'Tailwind CSS' },
  { id: 'figma', label: 'Figma' },
  { id: 'firebase', label: 'Firebase' },
];

const ROW_3 = [
  { id: 'uiux', label: 'UI/UX Design' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'crm', label: 'CRM Development' },
  { id: 'ai', label: 'AI Automation' },
  { id: 'cloud', label: 'Cloud Hosting' },
  { id: 'seo', label: 'SEO Optimization' },
];

function MarqueeRow({ items, trackClass }) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee-group relative overflow-hidden py-1.5">
      <div className={trackClass}>
        {doubled.map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            className="mx-2 sm:mx-2.5 inline-flex items-center gap-2.5 rounded-full border border-zinc-200/90 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0F172A] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5CE614] hover:shadow-md shrink-0"
          >
            <BrandIcon id={item.id} />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TechStackMarquee() {
  return (
    <section className="relative overflow-hidden bg-white-watermark py-14 sm:py-24 border-t border-zinc-200">
      <WhiteWatermarkLayer />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="fade-up" className="mx-auto max-w-2xl text-center">
          <h2 className="text-[1.75rem] leading-[1.18] font-extrabold text-[#0A0A0A] sm:text-4xl lg:text-5xl">
            The stack we <span className="brand-gradient-text">build on</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-600">
            Modern, well-supported technology chosen for scale, security and long-term
            maintainability – never for novelty.
          </p>
        </Reveal>
      </div>

      <Reveal variant="blur-in" delay={120} className="relative mt-12 space-y-3">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent" />

        <MarqueeRow items={ROW_1} trackClass="marquee-track-left" />
        <MarqueeRow items={ROW_2} trackClass="marquee-track-right" />
        <MarqueeRow items={ROW_3} trackClass="marquee-track-left-slow" />
      </Reveal>
    </section>
  );
}
