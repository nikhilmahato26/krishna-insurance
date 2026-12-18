import React from 'react';
import { generalFaqs, partnershipFaqs } from '@/config/faqs';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';
import { FAQSection } from '@/components/sections/FAQSection';
import { ExpertGuidanceCTA } from '@/components/sections/ExpertGuidanceCTA';

export const FAQPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Frequently Asked Questions (FAQ) | Krishna Insurance"
        description="Answers to common questions about selecting insurance plans, buying policies, comparing options, required documents, and claim assistance with Krishna Insurance."
        keywords={[
          'Insurance FAQ Junagadh',
          'Krishna Insurance questions',
          'Claim assistance FAQ',
        ]}
        path="/faq"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'FAQ', path: '/faq' },
        ]}
      />

      <PageHeader
        eyebrow="Help & Support"
        title="Frequently Asked Questions (FAQ)"
        subtitle="Clear answers regarding plan selection, documentation, policy servicing, and claim assistance."
        breadcrumbs={[{ label: 'FAQ' }]}
      />

      <FAQSection items={generalFaqs} />

      <FAQSection
        eyebrow="Collaboration Support"
        title="Business Partner Questions"
        subtitle="Information for Advocates, CAs, Garage Owners, Car Dealers, and Business Owners."
        items={partnershipFaqs}
      />

      <ExpertGuidanceCTA />
    </>
  );
};

export default FAQPage;
