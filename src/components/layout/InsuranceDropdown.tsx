import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { insuranceProducts } from '@/config/insuranceProducts';
import { InsuranceIcon } from '@/components/common/InsuranceIcon';

interface InsuranceDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  activePath: string;
}

export const InsuranceDropdown: React.FC<InsuranceDropdownProps> = ({
  isOpen,
  onClose,
  activePath,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={menuRef}
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.98 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          role="menu"
          aria-label="Insurance Plans"
          className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[600px] z-50"
        >
          <div className="bg-white rounded-xl border border-slate-200 shadow-elevated overflow-hidden">
            <div className="p-4 grid grid-cols-2 gap-1.5">
              {insuranceProducts.map((plan) => {
                const target = `/insurance/${plan.slug}`;
                const isActive = activePath === target;
                return (
                  <Link
                    key={plan.id}
                    to={target}
                    role="menuitem"
                    onClick={onClose}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00875F] ${
                      isActive
                        ? 'bg-[#E8F8F3] text-[#002B36] font-semibold'
                        : 'text-[#101828] hover:bg-[#F5F8FA] hover:text-[#00875F]'
                    }`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8F8F3] text-[#00875F]">
                      <InsuranceIcon name={plan.iconName} className="w-4 h-4" />
                    </span>
                    <span className="truncate font-medium">{plan.shortName}</span>
                  </Link>
                );
              })}
            </div>
            <div className="bg-[#F5F8FA] border-t border-slate-200 px-4 py-3 flex items-center justify-between">
              <Link
                to="/insurance"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00875F] hover:text-[#006E4D] transition-colors"
              >
                <span>Explore All Insurance Plans</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/collaboration"
                onClick={onClose}
                className="text-xs font-semibold text-[#002B36] hover:text-[#00875F] transition-colors"
              >
                Business Collaboration →
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
