import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';
import { AboutSection } from '@/components/sections/AboutSection';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { ExpertGuidanceCTA } from '@/components/sections/ExpertGuidanceCTA';
import { ContactSection } from '@/components/sections/ContactSection';

export const AboutPage: React.FC = () => {
  return (
    <>
      <SEO
        title="About Us | Krishna Insurance - Junagadh, Gujarat"
        description="Learn about Krishna Insurance in Junagadh, Gujarat — facilitating Life, Health, Motor, Home, Travel, Shop, Labour, and Fire Insurance under one roof."
        keywords={[
          'About Krishna Insurance',
          'Insurance advisor Junagadh',
          'Insurance services Gujarat',
        ]}
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />
      <PageHeader
        eyebrow="About Us"
        title="About Krishna Insurance"
        subtitle="Your Trusted Partner in Insurance Solutions — serving individuals, families, and businesses from Junagadh, Gujarat."
        breadcrumbs={[{ label: 'About Us' }]}
      />
      <AboutSection showFullPageLink={false} />
      <WhyChooseUs />
      <ExpertGuidanceCTA />
      <ContactSection />
    </>
  );
};

export default AboutPage;
