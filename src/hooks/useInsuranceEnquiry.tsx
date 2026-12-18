import React, { createContext, useCallback, useContext, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export interface InsurancePrefillState {
  insuranceType?: string;
  requirement?: string;
  nonce: number;
}

interface InsuranceEnquiryContextValue {
  prefill: InsurancePrefillState | null;
  navigateToConsultation: (options?: {
    insuranceType?: string;
    requirement?: string;
  }) => void;
  navigateToServices: () => void;
}

const InsuranceEnquiryContext =
  createContext<InsuranceEnquiryContextValue | null>(null);

export const InsuranceEnquiryProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [prefill, setPrefill] = useState<InsurancePrefillState | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToElement = useCallback((elementId: string) => {
    const attemptScroll = (triesLeft: number) => {
      const target = document.getElementById(elementId);
      if (target) {
        const yOffset = -88;
        const y = target.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        return;
      }
      if (triesLeft > 0) {
        window.setTimeout(() => attemptScroll(triesLeft - 1), 60);
      }
    };
    window.setTimeout(() => attemptScroll(12), 30);
  }, []);

  const navigateToConsultation = useCallback(
    (options?: { insuranceType?: string; requirement?: string }) => {
      if (options?.insuranceType || options?.requirement) {
        setPrefill({
          insuranceType: options.insuranceType,
          requirement: options.requirement,
          nonce: Date.now(),
        });
      }

      if (location.pathname !== '/') {
        navigate('/#request-consultation');
        scrollToElement('request-consultation');
      } else {
        scrollToElement('request-consultation');
      }
    },
    [location.pathname, navigate, scrollToElement]
  );

  const navigateToServices = useCallback(() => {
    const servicesEl = document.getElementById('insurance-services');
    if (servicesEl && location.pathname === '/') {
      scrollToElement('insurance-services');
      return;
    }
    navigate('/insurance');
  }, [location.pathname, navigate, scrollToElement]);

  return (
    <InsuranceEnquiryContext.Provider
      value={{ prefill, navigateToConsultation, navigateToServices }}
    >
      {children}
    </InsuranceEnquiryContext.Provider>
  );
};

export function useInsuranceEnquiry() {
  const ctx = useContext(InsuranceEnquiryContext);
  if (!ctx) {
    throw new Error(
      'useInsuranceEnquiry must be used inside InsuranceEnquiryProvider'
    );
  }
  return ctx;
}
