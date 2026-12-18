import React from 'react';
import { Info, Mail, MapPin, Phone } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';

export const GrievancePage: React.FC = () => {
  return (
    <>
      <SEO
        title="Grievance & Important Disclaimer | Krishna Insurance"
        description="Grievance redressal contact details and regulatory insurance distribution disclaimer for Krishna Insurance in Junagadh, Gujarat."
        path="/grievance"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Grievance', path: '/grievance' },
        ]}
      />

      <PageHeader
        eyebrow="Service Transparency & Redressal"
        title="Grievance Redressal & Disclaimer"
        subtitle="Clear channels to raise service concerns and review regulatory disclosures."
        breadcrumbs={[{ label: 'Grievance' }]}
      />

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-2xl border border-slate-200 bg-[#F5F8FA] p-6 sm:p-8 space-y-3">
            <div className="flex items-center gap-2.5 text-[#002B36]">
              <Info className="w-5 h-5 text-[#00875F]" aria-hidden="true" />
              <h2 className="font-heading text-xl font-bold">
                Important Disclaimer
              </h2>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-[#475467]">
              {businessConfig.disclaimer}
            </p>
            <p className="text-xs text-[#667085]">
              {businessConfig.recordsFootnote}
            </p>
          </div>

          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#475467]">
            <h2 className="font-heading text-xl font-bold text-[#002B36]">
              How to Raise a Grievance or Service Concern
            </h2>
            <p>
              Krishna Insurance is committed to prompt, transparent, and
              courteous assistance. If you have any concern regarding policy
              consultation, servicing follow-up, or claim coordination, please
              reach out directly using the details below so our team can address
              your request promptly.
            </p>

            <div className="rounded-2xl border border-slate-200 bg-white shadow-card p-6 space-y-3">
              <p className="font-heading text-base font-bold text-[#002B36]">
                {businessConfig.name} — Grievance &amp; Support Desk
              </p>
              <div className="space-y-2 text-sm text-[#475467]">
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#00875F] shrink-0" />
                  <a
                    href={businessConfig.phoneHref}
                    className="font-semibold text-[#002B36] hover:text-[#00875F] tabular-nums"
                  >
                    {businessConfig.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#00875F] shrink-0" />
                  <a
                    href={businessConfig.emailHref}
                    className="font-semibold text-[#002B36] hover:text-[#00875F] break-all"
                  >
                    {businessConfig.email}
                  </a>
                </p>
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#00875F] shrink-0 mt-0.5" />
                  <span>{businessConfig.address.fullAddress}</span>
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#667085]">
              For policy-specific underwriting or claim settlement escalations,
              policyholders may also escalate through the respective insurance
              company’s Grievance Redressal Officer or IRDAI’s Bima Bharosa
              portal as outlined in the issued policy schedule.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default GrievancePage;
