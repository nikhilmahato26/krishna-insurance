import React from 'react';
import { insuranceProducts } from '@/config/insuranceProducts';
import { SectionHeading } from '@/components/common/SectionHeading';
import { InsuranceCard } from '@/components/insurance/InsuranceCard';

interface InsurancePortfolioSectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}

export const InsurancePortfolioSection: React.FC<
  InsurancePortfolioSectionProps
> = ({
  eyebrow = 'Our Insurance Portfolio',
  title = 'Insurance Solutions for Every Need',
  subtitle = 'Explore comprehensive coverage options for you, your family, your vehicle, and your business.',
}) => {
  return (
    <section
      id="insurance-portfolio"
      className="py-12 sm:py-16 bg-[#F5F8FA] border-t border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          decorated
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {insuranceProducts.map((plan) => (
            <InsuranceCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
};
