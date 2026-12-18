import React from 'react';
import { businessConfig } from '@/config/business';
import { PageHeader } from '@/components/common/PageHeader';
import { SEO } from '@/components/common/SEO';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Privacy Policy | Krishna Insurance"
        description="Privacy Policy explaining how Krishna Insurance handles consultation enquiry form inputs, WhatsApp redirection, and third-party services."
        path="/privacy-policy"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ]}
      />

      <PageHeader
        eyebrow="Legal & Privacy"
        title="Privacy Policy"
        subtitle="How information submitted through our consultation and collaboration forms is handled."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base leading-relaxed text-[#475467]">
          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#002B36]">
              1. Information Collected Through Enquiry Forms
            </h2>
            <p>
              When you choose to complete the Insurance Consultation Form or the
              Collaboration Enquiry Form on this website, you voluntarily enter
              contact and requirement details (such as your full name, mobile
              number, selected insurance type, and brief requirement note).
            </p>
            <p>
              This website does not request Aadhaar numbers, PAN numbers,
              payment card credentials, OTPs, or uploaded identity documents
              through its online enquiry forms.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#002B36]">
              2. Purpose of Collecting Information
            </h2>
            <p>
              Your enquiry details are used solely to format your message so
              that you can initiate a direct consultation or partnership
              conversation with {businessConfig.name} regarding insurance
              options, renewals, policy servicing, or claim assistance.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#002B36]">
              3. WhatsApp-Based Enquiry Redirection
            </h2>
            <p>
              Submitting an enquiry prepares a prefilled WhatsApp link pointing
              to {businessConfig.name}’s official WhatsApp number (
              {businessConfig.phoneDisplay}) and opens WhatsApp on your device
              or browser. We do not store personal enquiry form submissions in a
              public database on this static website.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#002B36]">
              4. Third-Party Services
            </h2>
            <p>
              When you initiate a WhatsApp chat, place a phone call, send an
              email, or open our office address on Google Maps, you interact
              with third-party platforms (such as WhatsApp / Meta or Google)
              governed by their own respective privacy policies.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#002B36]">
              5. Contact Information
            </h2>
            <p>
              For questions regarding your privacy or enquiry communications,
              please contact:
            </p>
            <p className="text-[#002B36] font-medium">
              {businessConfig.name}
              <br />
              {businessConfig.address.fullAddress}
              <br />
              Phone: {businessConfig.phoneDisplay}
              <br />
              Email: {businessConfig.email}
            </p>
          </section>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicyPage;
