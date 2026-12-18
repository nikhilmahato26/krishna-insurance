import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';
import { ContactSection } from '@/components/sections/ContactSection';
import { ConsultationForm } from '@/components/forms/ConsultationForm';

export const ContactPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Contact Us | Krishna Insurance - Junagadh, Gujarat"
        description="Contact Krishna Insurance in Junagadh, Gujarat by phone (+91 9925 9925 07), WhatsApp, email (Krishnainsurance9925@gmail.com), or visit 118, Star Platinum Complex, Near Madhuram Gate."
        keywords={[
          'Contact Krishna Insurance',
          'Krishna Insurance address Junagadh',
          'Insurance enquiry phone',
        ]}
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ]}
      />

      <PageHeader
        eyebrow="Contact Krishna Insurance"
        title="Let's Discuss Your Insurance Requirements"
        subtitle="Visit our Junagadh office, call directly, email us, or request an insurance consultation over WhatsApp."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <ContactSection />

      <section className="py-12 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ConsultationForm id="request-consultation" />
        </div>
      </section>
    </>
  );
};

export default ContactPage;
