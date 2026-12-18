import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  HelpCircle,
  Info,
} from 'lucide-react';
import { insuranceProducts } from '@/config/insuranceProducts';
import { useInsuranceEnquiry } from '@/hooks/useInsuranceEnquiry';
import type { InsuranceProduct } from '@/types';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { InsuranceIcon } from '@/components/common/InsuranceIcon';
import { SEO } from '@/components/common/SEO';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { InsuranceCard } from '@/components/insurance/InsuranceCard';
import { buildWhatsAppUrl } from '@/utils/whatsapp';

interface InsuranceDetailsTemplateProps {
  plan: InsuranceProduct;
}

export const InsuranceDetailsTemplate: React.FC<
  InsuranceDetailsTemplateProps
> = ({ plan }) => {
  const { navigateToConsultation } = useInsuranceEnquiry();

  const relatedPlans = plan.relatedSlugs
    .map((slug) => insuranceProducts.find((item) => item.slug === slug))
    .filter((item): item is InsuranceProduct => Boolean(item));

  const directWhatsAppUrl = buildWhatsAppUrl(
    `Hello Krishna Insurance, I would like expert guidance regarding ${plan.name}. Please share suitable plan options and required details.`
  );

  return (
    <>
      <SEO
        title={plan.seoTitle}
        description={plan.seoDescription}
        keywords={plan.seoKeywords}
        path={`/insurance/${plan.slug}`}
        structuredDataType="service"
        serviceName={plan.name}
        serviceDescription={plan.shortDescription}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Insurance Plans', path: '/insurance' },
          { name: plan.name, path: `/insurance/${plan.slug}` },
        ]}
      />

      {/* Plan Hero Section */}
      <section className="bg-gradient-to-br from-[#001E29] via-[#002B36] to-[#00232E] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            variant="dark"
            items={[
              { label: 'Insurance Plans', to: '/insurance' },
              { label: plan.name },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-white/10 border border-[#00CFC1]/30 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#00CFC1]">
                <InsuranceIcon name={plan.iconName} className="w-4 h-4" />
                <span>Insurance Plan Overview</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight">
                {plan.name}
              </h1>
              <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                {plan.heroTagline}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    navigateToConsultation({ insuranceType: plan.name })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-sm px-6 py-3.5 shadow-lg transition-colors cursor-pointer"
                >
                  <span>Request Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#00CFC1]/45 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm px-6 py-3.5 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#00CFC1]" />
                  <span>WhatsApp Now</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-white/5 border border-[#00CFC1]/25 p-6 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#00CFC1]">
                  Important Disclosure
                </p>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Krishna Insurance is an insurance distribution and
                  facilitation brand. Insurance products are offered and
                  underwritten by respective IRDAI-registered insurance
                  companies, subject to their terms and conditions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview + Key Coverage Highlights */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#002B36]">
                Overview of {plan.name}
              </h2>
              <p className="text-base leading-relaxed text-[#475467]">
                {plan.overview}
              </p>
              <div className="rounded-xl bg-[#E8F8F3] border border-[#00875F]/20 p-4 flex items-start gap-3">
                <Info
                  className="w-5 h-5 text-[#00875F] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-xs sm:text-sm text-[#002B36] leading-relaxed">
                  Coverage benefits, exclusions, waiting periods, and premiums
                  depend on the specific insurer and policy variant selected.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#F5F8FA] border border-slate-200 p-6 h-full">
                <h3 className="font-heading text-lg font-bold text-[#002B36] mb-4">
                  Key Coverage Highlights
                </h3>
                <ul className="space-y-3">
                  {plan.keyBenefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm text-[#475467]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#00875F] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Should Consider & Indicative Documentation */}
      <section className="py-12 bg-[#F5F8FA] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white border border-slate-200 shadow-card p-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F8F3] text-[#00875F]">
                  <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-heading text-xl font-bold text-[#002B36]">
                    Who Should Consider This Plan
                  </h2>
                  <p className="text-xs text-[#667085]">
                    Ideal coverage profiles
                  </p>
                </div>
              </div>
              <ul className="space-y-2.5 text-sm text-[#475467]">
                {plan.whoShouldConsider.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-[#00875F] font-bold" aria-hidden="true">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 shadow-card p-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F8F3] text-[#00875F]">
                  <FileText className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-heading text-xl font-bold text-[#002B36]">
                    Indicative Document Checklist
                  </h2>
                  <p className="text-xs text-[#667085]">
                    Exact requirements depend on insurer &amp; plan
                  </p>
                </div>
              </div>
              <ul className="space-y-2.5 text-sm text-[#475467]">
                {plan.documentationExamples.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <span className="text-[#00875F] font-bold" aria-hidden="true">
                      •
                    </span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs & Quick Consultation CTA */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-heading text-2xl font-extrabold text-[#002B36]">
              {plan.shortName} FAQs
            </h2>
            <div className="space-y-3">
              {plan.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-xl bg-[#F5F8FA]/80 border border-slate-200 p-5"
                >
                  <h3 className="font-heading text-sm sm:text-base font-bold text-[#002B36] flex items-start gap-2">
                    <HelpCircle
                      className="w-4 h-4 text-[#00875F] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{faq.question}</span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475467] pl-6">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-gradient-to-br from-[#002B36] to-[#001E29] text-white p-7 shadow-elevated space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#00CFC1]">
                Get Expert Guidance
              </p>
              <h2 className="font-heading text-2xl font-extrabold">
                Enquire for {plan.name}
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                Preselect {plan.name} in our consultation form or connect
                directly with Krishna Insurance on WhatsApp.
              </p>
              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    navigateToConsultation({ insuranceType: plan.name })
                  }
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold text-sm px-5 py-3.5 transition-colors cursor-pointer"
                >
                  <span>Request Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center rounded-full border border-white/25 hover:bg-white/10 text-white font-semibold text-sm px-5 py-3 transition-colors"
                >
                  Contact Junagadh Office
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Insurance Plans */}
      <section className="py-12 sm:py-14 bg-[#F5F8FA] border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="font-heading text-2xl font-extrabold text-[#002B36]">
              Related Insurance Plans
            </h2>
            <Link
              to="/insurance"
              className="text-sm font-semibold text-[#00875F] hover:underline"
            >
              View All Plans →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedPlans.map((rel) => (
              <InsuranceCard key={rel.id} plan={rel} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
