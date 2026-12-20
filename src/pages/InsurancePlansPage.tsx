import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';
import { InsurancePortfolioSection } from '@/components/sections/InsurancePortfolioSection';
import { PartnershipBanner } from '@/components/sections/PartnershipBanner';
import { ExpertGuidanceCTA } from '@/components/sections/ExpertGuidanceCTA';

export const InsurancePlansPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Insurance Plans in Junagadh, Gujarat | Krishna Insurance"
        description="Explore Life, Health, Four Wheeler, Two Wheeler, Commercial Vehicle, Personal Accident, Home, Travel, Shop & Business, Labour, Fire, and Other Insurance Solutions with Krishna Insurance."
        keywords={[
          'Insurance plans Junagadh',
          'Life and health insurance',
          'Car and bike insurance Gujarat',
          'Commercial and shop insurance',
        ]}
        path="/insurance"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Insurance Plans', path: '/insurance' },
        ]}
      />

      <PageHeader
        eyebrow="Your Trusted Partner in Insurance Solutions"
        title="Our Insurance Services"
        subtitle="Protect what matters most — for you, your family, your vehicle, and your business assets."
        breadcrumbs={[{ label: 'Insurance Plans' }]}
      />

      <InsurancePortfolioSection
        eyebrow="12 Protection Categories"
        title="Insurance Solutions Under One Roof"
        subtitle="Choose any plan category below to view key coverage highlights, who should consider it, and document requirements."
      />

      <ExpertGuidanceCTA bgClassName="bg-white" />
      <PartnershipBanner />
    </>
  );
};

export default InsurancePlansPage;
