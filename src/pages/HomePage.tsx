import React from 'react';
import { SEO } from '@/components/common/SEO';
import { HeroSection } from '@/components/sections/HeroSection';
import { StatisticsSection } from '@/components/sections/StatisticsSection';
import { ConsultationForm } from '@/components/forms/ConsultationForm';
import { InsuranceServicesSection } from '@/components/sections/InsuranceServicesSection';
import { PartnershipBanner } from '@/components/sections/PartnershipBanner';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { InsurancePortfolioSection } from '@/components/sections/InsurancePortfolioSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { ExpertGuidanceCTA } from '@/components/sections/ExpertGuidanceCTA';

export const HomePage: React.FC = () => {
  return (
    <>
      <SEO
        title="Krishna Insurance | Complete Insurance Solutions in Junagadh, Gujarat"
        description="Protect what matters most with Krishna Insurance in Junagadh, Gujarat. Explore Life, Health, Four Wheeler, Two Wheeler, Commercial Vehicle, Home, Travel, Shop & Business, Labour, and Fire Insurance."
        keywords={[
          'Krishna Insurance Junagadh',
          'Insurance solutions Gujarat',
          'Life insurance Junagadh',
          'Health insurance Junagadh',
          'Car and two wheeler insurance',
          'Commercial vehicle insurance',
          'Shop and fire insurance',
          'Insurance consultation WhatsApp',
        ]}
        path="/"
        structuredDataType="home"
      />

      {/* 1. Hero Section + Mobile 3-Stat Bar */}
      <HeroSection />

      {/* 2. Desktop 3-Column Highlights Strip */}
      <StatisticsSection />

      {/* 3. Request an Insurance Consultation + Our Insurance Services (12-Item Grid) */}
      <section
        aria-label="Request Consultation and Insurance Services"
        className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#F5F8FA]/60"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5">
              <ConsultationForm />
            </div>

            <div className="lg:col-span-7">
              <InsuranceServicesSection compactInSplit />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Become Our Insurance Business Partner */}
      <PartnershipBanner />

      {/* 5. Why Choose Krishna Insurance? */}
      <WhyChooseUs />

      {/* 6. Detailed Insurance Solutions Cards (Learn More + Enquire Now) */}
      <InsurancePortfolioSection />

      {/* 7. What Our Clients Say */}
      <section
        aria-label="What Our Clients Say"
        className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200/70"
      >
        <div className="max-w-3xl mx-auto">
          <TestimonialsSection heading="What Our Clients Say" />
        </div>
      </section>

      {/* 8. Frequently Asked Questions (FAQ) */}
      <FAQSection bgClassName="bg-[#F5F8FA]/60" />

      {/* 9. Get the Right Insurance with Expert Guidance CTA */}
      <ExpertGuidanceCTA bgClassName="bg-white" />
    </>
  );
};

export default HomePage;
