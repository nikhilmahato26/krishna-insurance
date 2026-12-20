import React from 'react';
import { ChevronRight, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { buildDefaultWhatsAppMessage, buildWhatsAppUrl } from '@/utils/whatsapp';

export const ExpertGuidanceCTA: React.FC<{ bgClassName?: string }> = ({
  bgClassName = 'bg-[#F5F8FA]',
}) => {
  const whatsappUrl = buildWhatsAppUrl(buildDefaultWhatsAppMessage());

  return (
    <section
      aria-label="Expert Insurance Guidance CTA"
      className={`py-6 sm:py-10 px-4 sm:px-6 lg:px-8 ${bgClassName}`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#001E29] via-[#002B36] to-[#00232E] text-white shadow-elevated px-5 py-6 sm:px-8 sm:py-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -bottom-12 h-52 w-52 rounded-full bg-[#00CFC1]/15 blur-3xl"
          />

          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4 text-left">
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 border border-[#00CFC1]/35 text-[#00CFC1]">
                <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-white leading-tight">
                  Get the Right Insurance with{' '}
                  <span className="text-[#00CFC1]">Expert Guidance</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-200 max-w-xl">
                  Connect directly with Krishna Insurance on WhatsApp for plan comparisons, renewals, or claim support.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5 shrink-0 w-full md:w-auto justify-between md:justify-end">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-sm sm:text-[15px] px-6 py-3.5 shadow-lg shadow-[#00875F]/25 transition-all"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>WhatsApp Now</span>
                <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              {/* Vector Family-under-Protective-Hands Emblem */}
              <svg
                width="104"
                height="72"
                viewBox="0 0 120 84"
                fill="none"
                aria-hidden="true"
                className="hidden sm:block shrink-0 opacity-95"
              >
                <path
                  d="M14 48C26 24 44 12 60 12C76 12 94 24 106 48"
                  stroke="#00CFC1"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M22 50C33 31 47 21 60 21C73 21 87 31 98 50"
                  stroke="#00875F"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="48" cy="40" r="5" fill="#FFFFFF" />
                <path
                  d="M39 62C39 54 43 49 48 49C53 49 57 54 57 62"
                  fill="#FFFFFF"
                />
                <circle cx="72" cy="41" r="4.8" fill="#FFFFFF" />
                <path
                  d="M63 62C63 54.5 67 50 72 50C77 50 81 54.5 81 62"
                  fill="#FFFFFF"
                />
                <circle cx="60" cy="49" r="3.6" fill="#00CFC1" />
                <path
                  d="M53.5 64C53.5 58.5 56.5 55 60 55C63.5 55 66.5 58.5 66.5 64"
                  fill="#00CFC1"
                />
                <path
                  d="M18 68C32 74 46 76 60 76C74 76 88 74 102 68"
                  stroke="#FBBF24"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
