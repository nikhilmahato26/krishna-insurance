import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ScrollToTop } from '@/components/common/ScrollToTop';
import { MainLayout } from '@/components/layout/MainLayout';
import { InsuranceEnquiryProvider } from '@/hooks/useInsuranceEnquiry';

const HomePage = lazy(() => import('@/pages/HomePage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const InsurancePlansPage = lazy(() => import('@/pages/InsurancePlansPage'));
const InsuranceDetailPage = lazy(() => import('@/pages/InsuranceDetailPage'));
const CollaborationPage = lazy(() => import('@/pages/CollaborationPage'));
const ReviewsPage = lazy(() => import('@/pages/ReviewsPage'));
const FAQPage = lazy(() => import('@/pages/FAQPage'));
const PolicyServicingPage = lazy(() => import('@/pages/PolicyServicingPage'));
const ClaimAssistancePage = lazy(() => import('@/pages/ClaimAssistancePage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const PrivacyPolicyPage = lazy(() => import('@/pages/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('@/pages/TermsPage'));
const GrievancePage = lazy(() => import('@/pages/GrievancePage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

const PageFallback: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-white">
    <div className="flex flex-col items-center gap-3">
      <div className="h-9 w-9 rounded-full border-4 border-[#E8F8F3] border-t-[#00875F] animate-spin" />
      <p className="text-xs font-semibold text-[#667085]">Loading page…</p>
    </div>
  </div>
);

export function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <InsuranceEnquiryProvider>
          <ScrollToTop />
          <MainLayout>
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/insurance" element={<InsurancePlansPage />} />
                <Route
                  path="/insurance/:slug"
                  element={<InsuranceDetailPage />}
                />
                <Route path="/collaboration" element={<CollaborationPage />} />
                <Route path="/reviews" element={<ReviewsPage />} />
                <Route path="/faq" element={<FAQPage />} />
                <Route
                  path="/policy-servicing"
                  element={<PolicyServicingPage />}
                />
                <Route
                  path="/claim-assistance"
                  element={<ClaimAssistancePage />}
                />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms-and-conditions" element={<TermsPage />} />
                <Route path="/grievance" element={<GrievancePage />} />
                <Route path="/disclaimer" element={<GrievancePage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </MainLayout>
        </InsuranceEnquiryProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
