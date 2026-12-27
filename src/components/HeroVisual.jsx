'use client';

import { useState } from 'react';
import { Code2, BarChart3, TrendingUp, ShoppingCart, Target } from 'lucide-react';

export default function HeroVisual() {
  const [tappedWave, setTappedWave] = useState(false);

  const handleTap = () => {
    setTappedWave(true);
    setTimeout(() => setTappedWave(false), 2400);
  };

  return (
    <div
      onClick={handleTap}
      className={`mascot-group group relative mx-auto w-full max-w-[330px] sm:max-w-[430px] lg:max-w-[480px] select-none py-3 sm:py-4 cursor-pointer ${
        tappedWave ? 'is-waving' : ''
      }`}
    >
      <div className="pointer-events-none absolute inset-6 rounded-full bg-[#5CE614]/18 blur-[65px] transition-opacity duration-500 group-hover:bg-[#5CE614]/28" />

      <div
        className={`pointer-events-none absolute left-1/2 -translate-x-1/2 -top-1 sm:top-2 z-30 origin-bottom transition-all duration-300 ease-out ${
          tappedWave
            ? 'scale-100 opacity-100 translate-y-0'
            : 'scale-75 opacity-0 translate-y-1 group-hover:scale-100 group-hover:opacity-100 group-hover:translate-y-0'
        }`}
      >
        <div className="relative rounded-full border-2 border-[#5CE614] bg-white px-3.5 py-1.5 text-[11px] sm:text-xs font-extrabold text-[#0A0A0A] shadow-2xl whitespace-nowrap">
          <span className="mascot-emoji-wave mr-1.5 text-xs sm:text-sm">👋</span>
          Hello! Welcome to <span className="text-[#2E8B00]">techAyask</span>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-center px-4">
        <div className="relative w-[86%] sm:w-[92%] animate-float-slow transition-transform duration-300 group-hover:scale-[1.02]">
          <img
            src="/hero-body.png"
            alt="techAyask 3D Software Developer Mascot"
            className="w-full rounded-3xl object-contain mix-blend-lighten drop-shadow-[0_24px_50px_rgba(92,230,20,0.22)]"
            style={{
              WebkitMaskImage: 'radial-gradient(ellipse at center, black 68%, transparent 99%)',
              maskImage: 'radial-gradient(ellipse at center, black 68%, transparent 99%)',
            }}
          />
          <img
            src="/hero-hand.png"
            alt=""
            aria-hidden="true"
            className="mascot-hand-wave pointer-events-none absolute inset-0 w-full h-full object-contain"
            style={{ transformOrigin: '66.6% 39.2%' }}
          />
          <img
            src="/hero-cuff.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full object-contain"
          />
        </div>
      </div>

      <div
        className="animate-float-slow absolute left-0 sm:left-1 top-3 z-20 scale-[0.76] sm:scale-100 origin-top-left rounded-xl border border-white/15 bg-[#121418]/95 p-2.5 sm:p-3 shadow-2xl backdrop-blur-md"
        style={{ animationDelay: '0s', animationDuration: '5.5s' }}
      >
        <div className="flex items-center gap-1 mb-2">
          <span className="h-2 w-2 rounded-full bg-red-400" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-[#5CE614]" />
        </div>
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-[#65F31B]" />
          <div className="space-y-1">
            <div className="h-1.5 w-12 rounded-full bg-[#5CE614]" />
            <div className="h-1.5 w-8 rounded-full bg-zinc-500" />
          </div>
        </div>
      </div>

      <div
        className="animate-float-slow absolute right-0 sm:right-2 top-3 sm:top-2 z-20 scale-[0.76] sm:scale-100 origin-top-right rounded-xl border border-zinc-200 bg-white px-3 sm:px-3.5 py-2 sm:py-2.5 shadow-2xl"
        style={{ animationDelay: '1.1s', animationDuration: '6.2s' }}
      >
        <div className="flex items-end gap-1.5 h-8">
          <span className="w-2 h-3 rounded-sm bg-zinc-300" />
          <span className="w-2 h-5 rounded-sm bg-[#0A0A0A]" />
          <span className="w-2 h-4 rounded-sm bg-[#5CE614]/70" />
          <span className="w-2 h-8 rounded-sm bg-[#5CE614]" />
        </div>
      </div>

      <div
        className="animate-float-slow absolute left-0 top-[46%] z-20 scale-[0.74] sm:scale-100 origin-left rounded-xl border border-zinc-200 bg-white p-2.5 shadow-2xl w-26 sm:w-28"
        style={{ animationDelay: '0.6s', animationDuration: '5.8s' }}
      >
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-300" />
          </div>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0A0A0A] text-[#65F31B]">
            <ShoppingCart className="h-2.5 w-2.5" />
          </span>
        </div>
        <div className="h-7 rounded-lg bg-gradient-to-br from-[#5CE614]/30 to-[#5CE614]/5 border border-[#5CE614]/40 flex items-center justify-center">
          <BarChart3 className="h-4 w-4 text-[#0A0A0A]" />
        </div>
      </div>

      <div
        className="animate-float-slow absolute right-0 top-[50%] z-20 scale-[0.78] sm:scale-100 origin-right rounded-xl border border-zinc-200 bg-white px-2.5 sm:px-3 py-1.5 sm:py-2 shadow-2xl text-[#0A0A0A]"
        style={{ animationDelay: '1.6s', animationDuration: '6s' }}
      >
        <div className="text-[10px] font-extrabold tracking-wider text-[#0A0A0A]">SEO</div>
        <div className="mt-0.5 flex items-center gap-1 text-[#2E8B00]">
          <TrendingUp className="h-4 w-4" />
          <span className="text-[11px] font-extrabold">Ready</span>
        </div>
      </div>

      <div
        className="animate-float-slow absolute right-2 sm:right-6 bottom-3 sm:bottom-6 z-20 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 border-[#5CE614] bg-[#0A0A0A] text-[#65F31B] shadow-xl"
        style={{ animationDelay: '0.9s', animationDuration: '5.2s' }}
      >
        <Target className="h-4 w-4 sm:h-5 sm:w-5" />
      </div>
    </div>
  );
}
