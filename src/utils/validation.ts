import { z } from 'zod';

const cleanIndianMobile = (raw: string): string => {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
};

const indianMobileSchema = z
  .string()
  .trim()
  .transform(cleanIndianMobile)
  .refine((val) => /^[6-9]\d{9}$/.test(val), {
    message: 'Please enter a valid 10-digit mobile number.',
  });

export const consultationEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(100, 'Full name cannot exceed 100 characters.'),
  mobileNumber: indianMobileSchema,
  insuranceType: z
    .string()
    .trim()
    .min(1, 'Please choose your insurance requirement.'),
  requirement: z
    .string()
    .trim()
    .min(3, 'Please briefly tell us your requirement.')
    .max(500, 'Requirement details cannot exceed 500 characters.'),
});

export const partnershipEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(100, 'Full name cannot exceed 100 characters.'),
  mobileNumber: indianMobileSchema,
  email: z.string().trim().email('Please enter a valid email address.'),
  city: z
    .string()
    .trim()
    .min(2, 'Please enter your city.')
    .max(80, 'City name cannot exceed 80 characters.'),
  state: z
    .string()
    .trim()
    .min(2, 'Please enter your state.')
    .max(80, 'State name cannot exceed 80 characters.'),
  currentProfession: z
    .string()
    .trim()
    .min(2, 'Please enter your current profession.')
    .max(100, 'Profession cannot exceed 100 characters.'),
  experience: z.enum([
    'Fresher',
    'Less than 1 year',
    '1–3 years',
    '3–5 years',
    'More than 5 years',
  ]),
  additionalInfo: z
    .string()
    .trim()
    .max(500, 'Additional information cannot exceed 500 characters.')
    .optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Please confirm your consent to submit this enquiry.',
  }),
});
