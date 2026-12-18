import React from 'react';
import { insuranceProducts } from '@/config/insuranceProducts';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';
import { SectionHeading } from '@/components/common/SectionHeading';
import { InsuranceCard } from '@/components/insurance/InsuranceCard';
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

      <section className="py-12 sm:py-16 bg-[#F5F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="12 Protection Categories"
            title="Insurance Solutions Under One Roof"
            subtitle="Choose any plan category below to view key coverage highlights, who should consider it, and document requirements."
            decorated
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {insuranceProducts.map((plan) => (
              <InsuranceCard key={plan.id} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      <ExpertGuidanceCTA />
      <PartnershipBanner />
    </>
  );
};

export default InsurancePlansPage;
