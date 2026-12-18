import React from 'react';
import { businessConfig } from '@/config/business';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';

export const TermsPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Terms & Conditions | Krishna Insurance"
        description="Terms and Conditions governing the use of the Krishna Insurance website and consultation enquiry tools."
        path="/terms-and-conditions"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Terms & Conditions', path: '/terms-and-conditions' },
        ]}
      />

      <PageHeader
        eyebrow="Legal Information"
        title="Terms & Conditions"
        subtitle="General terms governing the use of Krishna Insurance's website and consultation services."
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
      />

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base leading-relaxed text-[#475467]">
          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#002B36]">
              1. Role of Krishna Insurance
            </h2>
            <p>
              {businessConfig.disclaimer} Information presented on this website
              is for general awareness and consultation initiation purposes.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#002B36]">
              2. Policy Issuance &amp; Underwriting
            </h2>
            <p>
              Submitting a consultation request or partnership enquiry does not
              bind coverage or establish an active insurance policy. Policy
              issuance, premium quotations, underwriting acceptance, inclusions,
              exclusions, waiting periods, and claim settlements are governed
              strictly by the respective insurer’s policy wordings and terms.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#002B36]">
              3. Indicative Figures
            </h2>
            <p>
              {businessConfig.recordsFootnote} Highlighted customer counts and
              years of experience represent general historical track record and
              do not guarantee future policy terms or claim outcomes.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#002B36]">
              4. External Platforms
            </h2>
            <p>
              Links opening WhatsApp or Google Maps direct you to third-party
              services outside our control. Users are advised not to share
              sensitive passwords or OTPs on any external chat or form.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#002B36]">
              5. Contact
            </h2>
            <p>
              Questions regarding these terms may be directed to{' '}
              {businessConfig.email} or {businessConfig.phoneDisplay}.
            </p>
          </section>
        </div>
      </section>
    </>
  );
};

export default TermsPage;
