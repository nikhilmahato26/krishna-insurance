import React from 'react';
import { useParams } from 'react-router-dom';
import { getInsuranceBySlug } from '@/config/insuranceProducts';
import { InsuranceDetailsTemplate } from '@/components/insurance/InsuranceDetailsTemplate';
import NotFoundPage from '@/pages/NotFoundPage';

export const InsuranceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const plan = slug ? getInsuranceBySlug(slug) : undefined;

  if (!plan) {
    return <NotFoundPage />;
  }

  return <InsuranceDetailsTemplate plan={plan} />;
};

export default InsuranceDetailPage;
