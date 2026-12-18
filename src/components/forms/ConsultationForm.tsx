import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CheckCircle2,
  ChevronRight,
  ClipboardEdit,
  FilePenLine,
  Phone,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import { businessConfig } from '@/config/business';
import { insuranceProducts } from '@/config/insuranceProducts';
import { useInsuranceEnquiry } from '@/hooks/useInsuranceEnquiry';
import type { ConsultationFormValues } from '@/types';
import { consultationEnquirySchema } from '@/utils/validation';
import {
  buildConsultationMessage,
  buildWhatsAppUrl,
  openWhatsAppChat,
} from '@/utils/whatsapp';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';

interface ConsultationFormProps {
  defaultInsuranceType?: string;
  id?: string;
}

export const ConsultationForm: React.FC<ConsultationFormProps> = ({
  defaultInsuranceType = '',
  id = 'request-consultation',
}) => {
  const { prefill } = useInsuranceEnquiry();
  const [highlightPulse, setHighlightPulse] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ConsultationFormValues>({
    resolver: zodResolver(consultationEnquirySchema),
    defaultValues: {
      fullName: '',
      mobileNumber: '',
      insuranceType: defaultInsuranceType,
      requirement: '',
    },
  });

  useEffect(() => {
    if (defaultInsuranceType) {
      setValue('insuranceType', defaultInsuranceType, {
        shouldValidate: false,
      });
    }
  }, [defaultInsuranceType, setValue]);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.insuranceType) {
      setValue('insuranceType', prefill.insuranceType, {
        shouldValidate: true,
      });
    }
    if (prefill.requirement) {
      setValue('requirement', prefill.requirement, { shouldValidate: true });
    }
    setHighlightPulse(true);
    const timer = window.setTimeout(() => setHighlightPulse(false), 1600);
    return () => window.clearTimeout(timer);
  }, [prefill, setValue]);

  const onSubmit = (values: ConsultationFormValues) => {
    const message = buildConsultationMessage(values);
    const url = buildWhatsAppUrl(message);
    setSubmittedUrl(url);
    openWhatsAppChat(message);
  };

  const inputBaseClass = (hasError: boolean) =>
    `w-full rounded-lg border bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#101828] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
        : 'border-[#E2E8F0] focus:border-[#00875F] focus:ring-[#00875F]/20'
    }`;

  return (
    <div
      id={id}
      className={`rounded-2xl bg-white border transition-all duration-300 shadow-panel overflow-hidden flex flex-col h-full ${
        highlightPulse
          ? 'border-[#00CFC1] ring-4 ring-[#00CFC1]/25'
          : 'border-slate-200/90'
      }`}
    >
      {/* Header matching Krishna Finance dark navy-teal header */}
      <div className="bg-gradient-to-r from-[#002B36] to-[#001E29] px-5 sm:px-6 py-4 flex items-center gap-3.5">
        <div className="h-11 w-11 rounded-xl bg-white/10 border border-[#00CFC1]/30 flex items-center justify-center text-[#00CFC1] shrink-0">
          <ClipboardEdit className="w-5 h-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="font-heading text-xl sm:text-[22px] font-bold text-white leading-tight">
            Request an Insurance Consultation
          </h2>
          <p className="text-xs sm:text-sm text-slate-200 mt-0.5">
            Get expert guidance to choose the right insurance plan.
          </p>
        </div>
      </div>

      {/* Form Body */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4"
      >
        <div className="space-y-3.5">
          {/* Your Full Name */}
          <div>
            <label
              htmlFor={`${id}-fullName`}
              className="block text-xs font-semibold text-[#002B36] mb-1.5"
            >
              Your Full Name <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <UserRound
                className="w-4 h-4 text-[#00875F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id={`${id}-fullName`}
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={
                  errors.fullName ? `${id}-fullName-error` : undefined
                }
                className={inputBaseClass(Boolean(errors.fullName))}
                {...register('fullName')}
              />
            </div>
            {errors.fullName && (
              <p
                id={`${id}-fullName-error`}
                role="alert"
                className="mt-1 text-xs font-medium text-red-600"
              >
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Mobile Number */}
          <div>
            <label
              htmlFor={`${id}-mobileNumber`}
              className="block text-xs font-semibold text-[#002B36] mb-1.5"
            >
              Mobile Number <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <Phone
                className="w-4 h-4 text-[#00875F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id={`${id}-mobileNumber`}
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="Enter your 10-digit mobile number"
                aria-invalid={Boolean(errors.mobileNumber)}
                aria-describedby={
                  errors.mobileNumber ? `${id}-mobileNumber-error` : undefined
                }
                className={inputBaseClass(Boolean(errors.mobileNumber))}
                {...register('mobileNumber')}
              />
            </div>
            {errors.mobileNumber && (
              <p
                id={`${id}-mobileNumber-error`}
                role="alert"
                className="mt-1 text-xs font-medium text-red-600"
              >
                {errors.mobileNumber.message}
              </p>
            )}
          </div>

          {/* Select Insurance Type */}
          <div>
            <label
              htmlFor={`${id}-insuranceType`}
              className="block text-xs font-semibold text-[#002B36] mb-1.5"
            >
              Select Insurance Type <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <ShieldCheck
                className="w-4 h-4 text-[#00875F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id={`${id}-insuranceType`}
                aria-invalid={Boolean(errors.insuranceType)}
                aria-describedby={
                  errors.insuranceType
                    ? `${id}-insuranceType-error`
                    : undefined
                }
                className={`${inputBaseClass(Boolean(errors.insuranceType))} appearance-none pr-9 cursor-pointer`}
                {...register('insuranceType')}
              >
                <option value="">Choose your insurance requirement</option>
                {insuranceProducts.map((plan) => (
                  <option key={plan.id} value={plan.name}>
                    {plan.name}
                  </option>
                ))}
              </select>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs"
              >
                ▼
              </span>
            </div>
            {errors.insuranceType && (
              <p
                id={`${id}-insuranceType-error`}
                role="alert"
                className="mt-1 text-xs font-medium text-red-600"
              >
                {errors.insuranceType.message}
              </p>
            )}
          </div>

          {/* Your Requirement */}
          <div>
            <label
              htmlFor={`${id}-requirement`}
              className="block text-xs font-semibold text-[#002B36] mb-1.5"
            >
              Your Requirement <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <FilePenLine
                className="w-4 h-4 text-[#00875F] absolute left-3.5 top-3 pointer-events-none"
                aria-hidden="true"
              />
              <textarea
                id={`${id}-requirement`}
                rows={3}
                placeholder="Briefly tell us your requirement (e.g., New Policy, Renewal, Claim Assistance etc.)"
                aria-invalid={Boolean(errors.requirement)}
                aria-describedby={
                  errors.requirement ? `${id}-requirement-error` : undefined
                }
                className={inputBaseClass(Boolean(errors.requirement))}
                {...register('requirement')}
              />
            </div>
            {errors.requirement && (
              <p
                id={`${id}-requirement-error`}
                role="alert"
                className="mt-1 text-xs font-medium text-red-600"
              >
                {errors.requirement.message}
              </p>
            )}
          </div>
        </div>

        {/* Submit & Trust Badges */}
        <div className="pt-2 space-y-2.5">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#00875F] hover:bg-[#006E4D] active:scale-[0.99] text-white font-semibold text-sm sm:text-[15px] px-5 py-3.5 shadow-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00CFC1] focus-visible:ring-offset-2"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>Get Expert Guidance on WhatsApp</span>
            <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          {submittedUrl && (
            <div
              role="status"
              className="rounded-lg bg-[#E8F8F3] border border-[#00875F]/25 px-3.5 py-2.5 text-xs text-[#002B36] flex items-center justify-between gap-2"
            >
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#00875F] shrink-0" />
                WhatsApp consultation prepared.
              </span>
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#00875F] hover:underline whitespace-nowrap"
              >
                Open WhatsApp →
              </a>
            </div>
          )}

          <div className="pt-1 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-1.5 text-[11px] sm:text-[11.5px] font-semibold text-[#002B36]">
            {businessConfig.consultationBadges.map((badge) => (
              <span key={badge} className="inline-flex items-center gap-1">
                <CheckCircle2
                  className="w-3.5 h-3.5 text-[#00875F] shrink-0"
                  aria-hidden="true"
                />
                <span>{badge}</span>
              </span>
            ))}
          </div>
        </div>
      </form>
    </div>
  );
};
