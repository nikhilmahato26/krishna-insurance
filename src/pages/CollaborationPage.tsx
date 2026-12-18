import React from 'react';
import {
  Briefcase,
  CheckCircle2,
  Handshake,
  Headset,
  Layers,
  TrendingUp,
} from 'lucide-react';
import { partnershipFaqs } from '@/config/faqs';
import { insuranceProducts } from '@/config/insuranceProducts';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';
import { InsuranceIcon } from '@/components/common/InsuranceIcon';
import { PartnershipForm } from '@/components/forms/PartnershipForm';
import { FAQSection } from '@/components/sections/FAQSection';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import {
  buildPartnershipDirectMessage,
  buildWhatsAppUrl,
} from '@/utils/whatsapp';

const partnershipHighlights = [
  {
    icon: Handshake,
    title: 'Trusted Collaboration',
    description:
      'Work closely with Krishna Insurance to serve your clients with structured policy and renewal guidance.',
  },
  {
    icon: Layers,
    title: 'Wide Range of Products',
    description:
      'Access discussions across Life, Health, Motor, Commercial Vehicle, Shop, Labour, and Fire Insurance.',
  },
  {
    icon: Headset,
    title: 'Policy & Claim Support',
    description:
      'Dedicated coordination from our Junagadh desk for proposals, endorsements, and claim guidance.',
  },
  {
    icon: TrendingUp,
    title: 'Grow Your Business',
    description:
      'Grow your business with insurance solutions and earn more with a trusted partner.',
  },
];

const idealForProfiles = [
  'Advocates',
  'CAs & Tax Consultants',
  'Garage Owners',
  'Car & Two-Wheeler Dealers',
  'Business Owners & Consultants',
  'Financial & Real Estate Advisors',
];

const onboardingSteps = [
  {
    step: '01',
    title: 'Connect With Our Team',
    text: 'Submit the collaboration form or message us directly on WhatsApp with your profession and city.',
  },
  {
    step: '02',
    title: 'Discuss Collaboration Model',
    text: 'Review insurance categories relevant to your client base, coordination process, and compliance guidelines.',
  },
  {
    step: '03',
    title: 'Start Assisting Clients',
    text: 'Begin collaborating with dedicated advisory, quote comparison, and servicing assistance from Krishna Insurance.',
  },
];

export const CollaborationPage: React.FC = () => {
  const quickWhatsappUrl = buildWhatsAppUrl(buildPartnershipDirectMessage());

  return (
    <>
      <SEO
        title="Insurance Business Partner Collaboration | Krishna Insurance"
        description="Become an Insurance Business Partner with Krishna Insurance. Ideal for Advocates, CAs, Garage Owners, Car Dealers, and Business Owners in Gujarat."
        keywords={[
          'Insurance business partner Gujarat',
          'Krishna Insurance collaboration',
          'Insurance partner Junagadh',
        ]}
        path="/collaboration"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Collaboration', path: '/collaboration' },
        ]}
      />

      <PageHeader
        eyebrow="Collaboration Opportunities"
        title="Become Our Insurance Business Partner"
        subtitle="Explore Professional Collaboration Opportunities with Krishna Insurance. Grow your business with insurance solutions and earn more with a trusted partner."
        breadcrumbs={[{ label: 'Collaboration' }]}
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#002B36]">
                Collaboration Overview
              </h2>
              <p className="text-base leading-relaxed text-[#475467]">
                Krishna Insurance collaborates with professionals, automotive
                businesses, and advisors across Gujarat who want to offer
                dependable life, health, motor, and commercial insurance
                solutions to their clients with smooth end-to-end servicing.
              </p>

              <a
                href={quickWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-sm px-6 py-3 shadow-sm transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Connect for Partnership on WhatsApp</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {partnershipHighlights.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-xl border border-slate-200 bg-[#F5F8FA]/70 p-4 space-y-1.5"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#E8F8F3] text-[#00875F]">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-sm font-bold text-[#002B36]">
                    {title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#667085]">
                    {description}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white shadow-card p-6">
              <h3 className="font-heading text-lg font-bold text-[#002B36] flex items-center gap-2 mb-4">
                <Briefcase
                  className="w-5 h-5 text-[#00875F]"
                  aria-hidden="true"
                />
                <span>Ideal For Professionals &amp; Businesses</span>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#475467]">
                {idealForProfiles.map((profile) => (
                  <li key={profile} className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[#00875F] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{profile}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-heading text-lg font-bold text-[#002B36] mb-3">
                Insurance Categories Available
              </h3>
              <div className="flex flex-wrap gap-2">
                {insuranceProducts.map((plan) => (
                  <span
                    key={plan.id}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F8F3] border border-[#00875F]/20 px-3 py-1.5 text-xs font-semibold text-[#002B36]"
                  >
                    <InsuranceIcon
                      name={plan.iconName}
                      className="w-3.5 h-3.5 text-[#00875F]"
                    />
                    <span>{plan.shortName}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <PartnershipForm />
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#F5F8FA] border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#002B36] text-center mb-8">
            Collaboration Onboarding Steps
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {onboardingSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl bg-white border border-slate-200 shadow-card p-6"
              >
                <span className="font-heading text-2xl font-extrabold text-[#00875F] tabular-nums">
                  {s.step}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#002B36]">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                  {s.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection
        eyebrow="Collaboration FAQs"
        title="Partner Collaboration Questions"
        subtitle="Common questions about partnering with Krishna Insurance."
        items={partnershipFaqs}
      />
    </>
  );
};

export default CollaborationPage;
