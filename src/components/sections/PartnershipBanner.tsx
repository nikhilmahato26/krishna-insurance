import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronRight,
  Handshake,
  TrendingUp,
} from 'lucide-react';
import {
  buildPartnershipDirectMessage,
  buildWhatsAppUrl,
} from '@/utils/whatsapp';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';

const idealForProfessions = [
  'Advocates',
  'CAs',
  'Garage Owners',
  'Car Dealers',
  'Accountants',
  'Business Owners & Others',
];

const partnerBenefits = [
  {
    title: 'Multi-Category Coverage',
    detail: 'Life, Health, Motor & Commercial',
  },
  {
    title: 'Dedicated Advisory Desk',
    detail: 'Quotation & proposal assistance',
  },
  {
    title: 'Policy & Claim Support',
    detail: 'Ongoing client servicing help',
  },
  {
    title: 'Trusted Partnership',
    detail: 'Transparent collaboration workflow',
  },
];

export const PartnershipBanner: React.FC = () => {
  const directWhatsappUrl = buildWhatsAppUrl(buildPartnershipDirectMessage());

  return (
    <section
      aria-label="Insurance Business Partner Collaboration"
      className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-elevated bg-white">
          {/* Top Dark Navy-Teal Banner */}
          <div className="relative bg-gradient-to-r from-[#001E29] via-[#002B36] to-[#00232E] text-white px-5 py-7 sm:px-8 lg:px-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#00CFC1]/10 blur-3xl"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left: Growth & Handshake Emblem */}
              <div className="lg:col-span-2 flex items-center justify-between lg:justify-start gap-4">
                <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center shrink-0">
                  <svg
                    viewBox="0 0 120 120"
                    className="absolute inset-0 w-full h-full"
                    aria-hidden="true"
                  >
                    <polygon
                      points="60,6 108,33 108,87 60,114 12,87 12,33"
                      fill="#002B36"
                      stroke="#00CFC1"
                      strokeWidth="3"
                      strokeOpacity="0.75"
                    />
                    <polygon
                      points="60,14 101,37.5 101,82.5 60,106 19,82.5 19,37.5"
                      fill="#00875F"
                      fillOpacity="0.18"
                      stroke="#00CFC1"
                      strokeWidth="1"
                      strokeOpacity="0.3"
                    />
                  </svg>
                  <Handshake
                    className="relative z-10 w-9 h-9 sm:w-10 sm:h-10 text-[#00CFC1]"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </div>

                {/* Mobile Rising Growth Bars Graphic */}
                <div className="lg:hidden">
                  <svg
                    width="92"
                    height="64"
                    viewBox="0 0 108 72"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 40L44 25L62 32L92 10"
                      stroke="#00CFC1"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M80 9H94V23"
                      stroke="#00CFC1"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <rect x="20" y="50" width="18" height="18" rx="4" fill="#00875F" />
                    <rect x="44" y="40" width="18" height="28" rx="4" fill="#00CFC1" />
                    <rect x="68" y="28" width="18" height="40" rx="4" fill="#00875F" />
                  </svg>
                </div>
              </div>

              {/* Center: Exact Title & Subtitle from uploaded image */}
              <div className="lg:col-span-6 space-y-2.5 text-center lg:text-left">
                <p className="inline-flex items-center justify-center lg:justify-start gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.11em] sm:tracking-[0.16em] text-[#00CFC1] whitespace-nowrap">
                  <TrendingUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Partner With Krishna Insurance</span>
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  Become Our Insurance Business Partner
                </h2>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Explore Professional Collaboration Opportunities with Krishna Insurance.
                </p>
              </div>

              {/* Right: Desktop 4-item list */}
              <div className="hidden lg:block lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-7 space-y-2.5">
                {partnerBenefits.map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#00CFC1] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-xs xl:text-sm leading-snug">
                      <span className="font-bold text-white">{benefit.title}</span>{' '}
                      <span className="text-slate-300">({benefit.detail})</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom White Card: Ideal For + Earn More line + Direct WhatsApp CTA */}
          <div className="px-5 py-6 sm:px-8 lg:px-10 bg-white space-y-6">
            {/* Ideal For Box matching uploaded image & Krishna Finance style */}
            <div className="relative rounded-2xl border border-slate-200 bg-[#F5F8FA]/80 px-4 sm:px-6 pt-6 pb-5">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <span className="inline-block rounded-full bg-amber-400 px-5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#002B36] shadow-xs">
                  Ideal For
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-wrap lg:items-center lg:justify-between gap-x-4 gap-y-2.5 pt-1">
                {idealForProfessions.map((profession) => (
                  <div
                    key={profession}
                    className="flex items-center gap-1.5 sm:gap-2 text-[12px] sm:text-[13px] font-semibold text-[#002B36]"
                  >
                    <CheckCircle2
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00875F] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{profession}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Growth Copy + CTA */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-center lg:text-left">
                <span className="hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F8F3] text-[#00875F]">
                  <TrendingUp className="w-5 h-5" aria-hidden="true" />
                </span>
                <p className="font-heading text-base sm:text-lg font-extrabold text-[#002B36] leading-snug">
                  Grow Your Business with Insurance Solutions &amp;{' '}
                  <span className="text-[#00875F]">Earn More</span> with a
                  Trusted Partner!
                </p>
              </div>

              <div className="w-full lg:w-auto flex flex-col sm:flex-row items-center justify-end gap-3 shrink-0">
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-sm px-6 py-3.5 shadow-md shadow-[#00875F]/20 transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Connect for Partnership on WhatsApp</span>
                  <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <Link
                  to="/collaboration"
                  className="text-xs sm:text-sm font-bold text-[#002B36] hover:text-[#00875F] transition-colors whitespace-nowrap"
                >
                  Collaboration Details →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
