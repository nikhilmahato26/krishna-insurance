import React from 'react';
import {
  ClipboardCheck,
  FileSearch,
  Headset,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import { businessConfig } from '@/config/business';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ConsultationForm } from '@/components/forms/ConsultationForm';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { buildClaimAssistanceMessage, buildWhatsAppUrl } from '@/utils/whatsapp';

const claimSteps = [
  {
    step: '01',
    icon: PhoneCall,
    title: 'Prompt Claim Intimation',
    detail:
      'Contact Krishna Insurance immediately upon hospitalization, vehicle incident, or asset damage so timely intimation is logged with the insurer.',
  },
  {
    step: '02',
    icon: ClipboardCheck,
    title: 'Document Checklist Guidance',
    detail:
      'We share the exact insurer-specific claim checklist—hospital bills, discharge summary, FIR/surveyor forms, or repair estimates.',
  },
  {
    step: '03',
    icon: FileSearch,
    title: 'Cashless or Reimbursement Follow-Up',
    detail:
      'Assist in coordinating cashless network hospital/garage pre-authorization or structured reimbursement submission.',
  },
  {
    step: '04',
    icon: Headset,
    title: 'Query Resolution Support',
    detail:
      'Help understand and respond accurately to insurer or TPA documentation queries until claim closure.',
  },
];

export const ClaimAssistancePage: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(buildClaimAssistanceMessage());

  return (
    <>
      <SEO
        title="Claim Assistance | Krishna Insurance Junagadh"
        description="Step-by-step insurance claim assistance for Health, Motor, Life, and Commercial policies with Krishna Insurance in Junagadh, Gujarat."
        keywords={[
          'Insurance claim assistance Junagadh',
          'Cashless claim support Gujarat',
          'Motor and health claim help',
        ]}
        path="/claim-assistance"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Claim Assistance', path: '/claim-assistance' },
        ]}
      />

      <PageHeader
        eyebrow="Dedicated Claim Support"
        title="Claim Assistance"
        subtitle="Clear guidance on claim intimation, documentation, and coordination when you need support most."
        breadcrumbs={[{ label: 'Claim Assistance' }]}
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Step-by-Step Support"
            title="How Krishna Insurance Assists With Claims"
            subtitle="We help simplify paperwork and coordination while final claim assessment and settlement remain with the respective IRDAI-registered insurer."
            decorated
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {claimSteps.map(({ step, icon: Icon, title, detail }) => (
              <div
                key={step}
                className="rounded-2xl border border-slate-200 bg-[#F5F8FA]/80 p-6 space-y-3 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F8F3] text-[#00875F]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="font-heading text-xl font-extrabold text-[#00875F] tabular-nums">
                    {step}
                  </span>
                </div>
                <h3 className="font-heading text-base font-bold text-[#002B36]">
                  {title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#475467]">
                  {detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#001E29] via-[#002B36] to-[#00232E] text-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="w-6 h-6 text-[#00CFC1] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-heading text-lg sm:text-xl font-bold">
                  Need Immediate Claim Assistance?
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 mt-1">
                  Call {businessConfig.phoneDisplay} or message our claim
                  assistance desk on WhatsApp right away.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={businessConfig.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#00CFC1]/55 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm px-5 py-3 transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#00CFC1]" />
                <span>Call Desk</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-sm px-6 py-3 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Claim Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#F5F8FA] border-t border-slate-200/70">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ConsultationForm id="claim-assistance-form" />
        </div>
      </section>
    </>
  );
};

export default ClaimAssistancePage;
