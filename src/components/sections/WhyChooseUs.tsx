import React from 'react';
import {
  Handshake,
  Headset,
  Layers,
  ShieldCheck,
  UsersRound,
  Zap,
} from 'lucide-react';

const benefits = [
  {
    icon: Handshake,
    title: 'Expert & Personalized Advice',
    description:
      'Guidance tailored to your family size, health priorities, vehicle profile, and business risks.',
  },
  {
    icon: ShieldCheck,
    title: 'Policy & Claim Assistance',
    description:
      'Dedicated help for policy selection, timely renewals, endorsements, and claim coordination.',
  },
  {
    icon: Layers,
    title: 'Multiple Insurance Options',
    description:
      'Compare benefits, riders, and coverage structures across leading IRDAI-registered insurers.',
  },
  {
    icon: UsersRound,
    title: 'Trusted & Reliable Service',
    description:
      'Transparent communication and dependable assistance backed by 7+ years of experience.*',
  },
  {
    icon: Zap,
    title: 'Quick & Smooth Process',
    description:
      'Fast consultation over WhatsApp, phone, or in-office visit with clear document checklists.',
  },
  {
    icon: Headset,
    title: 'End-to-End Support',
    description:
      'Continued support beyond policy issuance—covering renewals, updates, and claims.',
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section
      id="why-choose-us"
      className="py-12 sm:py-16 bg-white border-t border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
          <div className="flex items-center justify-center gap-3">
            <span
              className="hidden sm:block h-[2px] w-10 bg-gradient-to-r from-transparent to-[#00875F]"
              aria-hidden="true"
            />
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#002B36]">
              Why Choose{' '}
              <span className="text-[#00875F]">Krishna Insurance?</span>
            </h2>
            <span
              className="hidden sm:block h-[2px] w-10 bg-gradient-to-l from-transparent to-[#00875F]"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2.5 text-sm sm:text-base text-[#667085]">
            Clear advice, multiple plan choices, and reliable support at every step.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-[#F5F8FA]/65 hover:bg-white hover:border-[#00875F]/40 shadow-xs hover:shadow-card p-4 sm:p-6 text-center md:text-left transition-all"
            >
              <span className="mx-auto md:mx-0 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F8F3] text-[#00875F] mb-3">
                <Icon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="font-heading text-sm sm:text-lg font-bold text-[#002B36] leading-snug">
                {title}
              </h3>
              <p className="hidden sm:block mt-2 text-xs sm:text-sm leading-relaxed text-[#667085]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
