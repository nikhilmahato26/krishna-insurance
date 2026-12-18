import React from 'react';
import { Award, ShieldCheck, UsersRound } from 'lucide-react';
import { statisticsConfig } from '@/config/statistics';

const iconLookup = {
  UsersRound,
  Award,
  ShieldCheck,
};

export const StatisticsSection: React.FC = () => {
  const verifiedStats = statisticsConfig.filter((s) => s.verified);

  if (verifiedStats.length === 0) return null;

  return (
    <section
      aria-label="Key Highlights"
      className="hidden lg:block relative z-10 -mt-6 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="rounded-2xl bg-white border border-slate-200/90 shadow-elevated px-6 py-5">
          <div className="grid grid-cols-3 divide-x divide-slate-200">
            {verifiedStats.map((stat) => {
              const Icon = iconLookup[stat.iconName];
              return (
                <div
                  key={stat.id}
                  className="flex items-center justify-center gap-4 px-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8F8F3] text-[#00875F]">
                    <Icon className="w-6 h-6" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-xl xl:text-[24px] font-extrabold text-[#002B36] leading-tight tabular-nums">
                      {stat.displayValue}
                    </p>
                    <p className="mt-0.5 text-xs xl:text-sm font-semibold text-[#475467]">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
