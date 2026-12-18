import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, PhoneCall, X } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { insuranceProducts } from '@/config/insuranceProducts';
import { BrandLogo } from '@/components/common/BrandLogo';
import { InsuranceIcon } from '@/components/common/InsuranceIcon';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { useInsuranceEnquiry } from '@/hooks/useInsuranceEnquiry';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({
  isOpen,
  onClose,
}) => {
  const [plansExpanded, setPlansExpanded] = useState(false);
  const { pathname } = useLocation();
  const { navigateToConsultation } = useInsuranceEnquiry();

  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Collaboration', to: '/collaboration' },
    { label: 'Reviews', to: '/reviews' },
    { label: 'Policy Servicing', to: '/policy-servicing' },
    { label: 'Claim Assistance', to: '/claim-assistance' },
    { label: 'FAQ', to: '/faq' },
    { label: 'Contact Us', to: '/contact' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#001E29]/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
              <Link
                to="/"
                onClick={onClose}
                aria-label="Krishna Insurance Home"
              >
                <BrandLogo compact />
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#002B36] hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00875F]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
              {navItems.slice(0, 2).map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-lg text-[15px] font-semibold transition-colors ${
                    pathname === item.to
                      ? 'bg-[#E8F8F3] text-[#00875F]'
                      : 'text-[#101828] hover:bg-[#F5F8FA]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              {/* Insurance Plans Accordion */}
              <div className="rounded-lg border border-slate-200/80 overflow-hidden my-1">
                <button
                  type="button"
                  onClick={() => setPlansExpanded((prev) => !prev)}
                  aria-expanded={plansExpanded}
                  className={`w-full flex items-center justify-between px-3.5 py-3 text-[15px] font-semibold transition-colors ${
                    pathname.startsWith('/insurance')
                      ? 'bg-[#E8F8F3] text-[#00875F]'
                      : 'text-[#101828] hover:bg-[#F5F8FA]'
                  }`}
                >
                  <span>Insurance Plans</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      plansExpanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {plansExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden bg-[#F5F8FA] border-t border-slate-200/70"
                    >
                      <div className="p-2 space-y-0.5">
                        <Link
                          to="/insurance"
                          className="block px-3 py-2 rounded-md text-xs font-bold uppercase tracking-wider text-[#00875F] hover:bg-white"
                        >
                          All Insurance Plans →
                        </Link>
                        {insuranceProducts.map((plan) => (
                          <Link
                            key={plan.id}
                            to={`/insurance/${plan.slug}`}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                              pathname === `/insurance/${plan.slug}`
                                ? 'bg-white text-[#00875F] font-semibold'
                                : 'text-[#101828] hover:bg-white'
                            }`}
                          >
                            <InsuranceIcon
                              name={plan.iconName}
                              className="w-4 h-4 text-[#00875F] shrink-0"
                            />
                            <span>{plan.shortName}</span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navItems.slice(2).map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-lg text-[15px] font-semibold transition-colors ${
                    pathname === item.to
                      ? 'bg-[#E8F8F3] text-[#00875F]'
                      : 'text-[#101828] hover:bg-[#F5F8FA]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="p-4 border-t border-slate-200 bg-[#F5F8FA] space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigateToConsultation();
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-semibold px-5 py-3 text-sm shadow-sm transition-colors cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Request Consultation</span>
              </button>
              <a
                href={businessConfig.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#002B36]/20 bg-white hover:bg-slate-50 text-[#002B36] font-semibold px-5 py-3 text-sm transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#00875F]" aria-hidden="true" />
                <span>Call {businessConfig.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
