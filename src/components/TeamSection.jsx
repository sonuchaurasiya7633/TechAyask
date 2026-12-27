'use client';

import { Sparkles } from 'lucide-react';
import { TEAM_MEMBERS } from '@/data/companyData';
import { WhiteWatermarkLayer } from './WatermarkBg';
import Reveal from './Reveal';

export default function TeamSection({ compact = false, members }) {
  const teamList = members?.length ? members : TEAM_MEMBERS;

  return (
    <section
      className={
        compact
          ? ''
          : 'relative overflow-hidden bg-white-watermark py-14 sm:py-22 border-y border-zinc-200'
      }
    >
      {!compact && <WhiteWatermarkLayer />}

      <div className={compact ? 'relative' : 'relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'}>
        <Reveal variant="fade-up" className="max-w-2xl text-center sm:text-left mx-auto sm:mx-0">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#65F31B]">
            <Sparkles className="h-3.5 w-3.5" />
            The People Behind techAyask
          </p>
          <h2 className="mt-3 text-[1.75rem] leading-[1.18] font-extrabold text-[#0A0A0A] sm:text-4xl">
            Meet Our Dedicated Team
          </h2>
          <p className="mt-2.5 text-[13px] sm:text-base text-zinc-600">
            Work directly with the founders, designers, and engineers building your product.
          </p>
        </Reveal>

        <div className="mt-8 sm:mt-10 flex flex-wrap justify-center gap-4 sm:gap-5">
          {teamList.map((member, idx) => (
            <Reveal
              key={member._id || member.name}
              variant="spring-up"
              delay={idx * 85}
              duration={680}
              className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] flex"
            >
              <article className="group relative w-full overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#5CE614] hover:shadow-xl hover:shadow-[#5CE614]/10 flex flex-col justify-between">
                <div className="h-1 w-full bg-gradient-to-r from-[#0A0A0A] via-[#5CE614] to-[#0A0A0A] opacity-80 group-hover:opacity-100 transition-opacity" />

                <div className="p-5 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="relative shrink-0">
                      <div className="h-[68px] w-[68px] sm:h-[74px] sm:w-[74px] overflow-hidden rounded-full ring-[2.5px] ring-[#5CE614] ring-offset-2 ring-offset-white bg-[#0A0A0A] shadow-md">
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
                      <h3 className="mt-1.5 truncate text-lg font-extrabold text-[#0A0A0A] leading-tight">
                        {member.name}
                      </h3>
                      <p className="truncate text-[11px] font-semibold text-zinc-500">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <p className="text-[13px] leading-relaxed text-zinc-600 line-clamp-2">
                    {member.bio}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 border-t border-zinc-100 bg-zinc-50/80 px-5 py-3">
                  {(member.skills || []).slice(0, 3).map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1 rounded-full border border-zinc-200/90 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-zinc-700 transition-colors group-hover:border-[#5CE614]/60 group-hover:text-[#0A0A0A]"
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
  );
}
