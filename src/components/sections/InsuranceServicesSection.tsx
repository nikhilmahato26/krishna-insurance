import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { insuranceProducts } from '@/config/insuranceProducts';
import { InsuranceIcon } from '@/components/common/InsuranceIcon';

interface InsuranceServicesSectionProps {
  compactInSplit?: boolean;
}

export const InsuranceServicesSection: React.FC<
  InsuranceServicesSectionProps
> = ({ compactInSplit = false }) => {
  return (
    <div
      id="insurance-services"
      className={
        compactInSplit
          ? 'rounded-2xl bg-white border border-slate-200/90 shadow-panel p-5 sm:p-6 flex flex-col justify-between h-full'
          : 'py-6 px-4 bg-white'
      }
    >
      <div>
        <div className="flex items-center justify-center gap-3 mb-5">
          <span
            className="h-[2px] w-10 bg-gradient-to-r from-transparent to-[#00875F]"
            aria-hidden="true"
          />
          <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#002B36] text-center">
            Our Insurance Services
          </h2>
          <span
            className="h-[2px] w-10 bg-gradient-to-l from-transparent to-[#00875F]"
            aria-hidden="true"
          />
        </div>

        {/* 12-item 3x4 Grid on mobile & split desktop matching uploaded image */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
          {insuranceProducts.map((plan) => (
            <Link
              key={plan.id}
              to={`/insurance/${plan.slug}`}
              className="group flex flex-col items-center justify-center text-center rounded-xl border border-slate-200/80 bg-[#F5F8FA] hover:bg-[#E8F8F3] hover:border-[#00875F]/45 px-2 py-3.5 sm:py-4 transition-all duration-200 shadow-xs hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00875F]"
            >
              <span className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-[#E8F8F3] text-[#00875F] group-hover:bg-[#00875F] group-hover:text-white transition-colors">
                <InsuranceIcon
                  name={plan.iconName}
                  className="w-5 h-5 sm:w-6 sm:h-6"
                />
              </span>
              <span className="mt-2 text-[11px] sm:text-[13px] font-bold text-[#002B36] group-hover:text-[#006E4D] leading-[1.2]">
                {plan.shortName}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {compactInSplit && (
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-[#667085]">
            Tap any insurance category to view coverage details &amp; checklist.
          </p>
          <Link
            to="/insurance"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#00875F] hover:text-[#006E4D] transition-colors"
          >
            <span>Explore All Insurance Plans</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
};
