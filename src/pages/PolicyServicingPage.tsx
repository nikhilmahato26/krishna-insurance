import React from 'react';
import {
  CheckCircle2,
  FileCheck2,
  FilePenLine,
  RefreshCw,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ConsultationForm } from '@/components/forms/ConsultationForm';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { buildClaimAssistanceMessage, buildWhatsAppUrl } from '@/utils/whatsapp';

const servicingItems = [
  {
    icon: RefreshCw,
    title: 'Timely Policy Renewals',
    description:
      'Renewal reminders, updated quote comparisons, NCB verification, and seamless policy continuation before due dates.',
  },
  {
    icon: FilePenLine,
    title: 'Policy Endorsements & Corrections',
    description:
      'Support for name spelling corrections, address updates, vehicle hypothecation addition/removal, and sum insured revisions.',
  },
  {
    icon: UserCheck,
    title: 'Nominee & Contact Updates',
    description:
      'Guidance on updating nominee details, registered mobile numbers, or email IDs across life, health, and motor policies.',
  },
  {
    icon: FileCheck2,
    title: 'Digital Policy Copy & 80D Statements',
    description:
      'Quick assistance in retrieving duplicate policy schedules, renewal receipts, or tax-deduction premium certificates.',
  },
];

export const PolicyServicingPage: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(buildClaimAssistanceMessage());

  return (
    <>
      <SEO
        title="Policy Servicing | Krishna Insurance Junagadh"
        description="End-to-end policy servicing support including renewals, endorsements, nominee updates, NCB checks, and policy copy assistance from Krishna Insurance."
        keywords={[
          'Policy servicing Junagadh',
          'Insurance renewal support',
          'Policy endorsement help',
        ]}
        path="/policy-servicing"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Policy Servicing', path: '/policy-servicing' },
        ]}
      />

      <PageHeader
        eyebrow="Customer Support"
        title="Policy Servicing"
        subtitle="Dedicated assistance for policy renewals, endorsements, nominee updates, and portfolio servicing."
        breadcrumbs={[{ label: 'Policy Servicing' }]}
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Ongoing Support"
            title="How We Help After Policy Issuance"
            subtitle="Buying a policy is just the first step—our Junagadh desk stays accessible whenever your policy needs an update or timely renewal."
            decorated
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {servicingItems.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-[#F5F8FA]/70 p-6 space-y-2.5 shadow-xs"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F8F3] text-[#00875F]">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-lg font-bold text-[#002B36]">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-[#475467]">
                  {description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-[#002B36] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="w-6 h-6 text-[#00CFC1] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-heading text-lg font-bold">
                  Need help with an existing policy renewal or update?
                </h3>
                <p className="text-sm text-slate-300 mt-1">
                  Share your policy requirement directly on WhatsApp or use the
                  consultation form below.
                </p>
              </div>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-sm px-6 py-3 shrink-0 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Servicing Desk</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#F5F8FA] border-t border-slate-200/70">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center justify-center gap-2 text-xs font-semibold text-[#00875F]">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>Submit your policy servicing details for prompt callback</span>
          </div>
          <ConsultationForm id="policy-servicing-form" />
        </div>
      </section>
    </>
  );
};

export default PolicyServicingPage;
