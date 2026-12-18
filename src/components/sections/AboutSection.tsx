import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Headset,
  Layers,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { businessConfig } from '@/config/business';
import { SectionHeading } from '@/components/common/SectionHeading';

const aboutBenefits = [
  {
    icon: Layers,
    title: '12 Insurance Categories',
    detail:
      'Life, health, four-wheeler, two-wheeler, commercial vehicle, home, travel, shop, labour, and fire insurance under one roof.',
  },
  {
    icon: Compass,
    title: 'Personalized Policy Guidance',
    detail:
      'Clear comparison of sum insured, riders, waiting periods, and exclusions before you decide.',
  },
  {
    icon: ShieldCheck,
    title: 'Policy & Claim Assistance',
    detail:
      'Dedicated support for policy renewals, endorsements, and claim intimation follow-ups.',
  },
  {
    icon: Headset,
    title: 'Direct Local Support',
    detail:
      'Connect with our Junagadh office via phone, WhatsApp, email, or an in-person visit.',
  },
];

interface AboutSectionProps {
  showFullPageLink?: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  showFullPageLink = true,
}) => {
  return (
    <section
      id="about-krishna-insurance"
      className="py-12 sm:py-16 bg-white border-t border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <SectionHeading
              eyebrow="About Krishna Insurance"
              title="Protection for Your Family, Vehicle & Business."
              align="left"
            />

            <p className="-mt-4 text-base leading-relaxed text-[#475467]">
              Krishna Insurance is an insurance distribution and facilitation
              brand based in Junagadh, Gujarat. With 7+ years of experience* and
              5000+ happy customers*, we help individuals, families, and
              businesses choose suitable insurance plans with confidence.
            </p>

            <div className="rounded-xl bg-[#002B36] text-white px-4 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#00CFC1] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#00CFC1]">
                    {businessConfig.address.city}, {businessConfig.address.region}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-white">
                    All-in-One Insurance Distribution &amp; Servicing
                  </p>
                </div>
              </div>
              <CheckCircle2
                className="w-5 h-5 text-[#00CFC1] shrink-0"
                aria-hidden="true"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-sm px-6 py-3 shadow-sm transition-colors"
              >
                <span>Contact Our Team</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              {showFullPageLink && (
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#002B36]/20 hover:border-[#00875F] text-[#002B36] hover:text-[#00875F] font-semibold text-sm px-5 py-3 transition-colors"
                >
                  <span>About Us</span>
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {aboutBenefits.map(({ icon: Icon, title, detail }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-[#F5F8FA]/80 hover:bg-white hover:border-[#00875F]/40 shadow-xs hover:shadow-card p-5 space-y-2 transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F8F3] text-[#00875F]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-sm sm:text-base font-bold text-[#002B36]">
                    {title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#667085]">
                  {detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
