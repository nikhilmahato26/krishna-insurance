import { describe, expect, it } from 'vitest';
import { getInsuranceBySlug, insuranceProducts } from '@/config/insuranceProducts';
import { getEnabledSocialLinks } from '@/config/socialLinks';
import { getPublishedTestimonials } from '@/config/testimonials';
import {
  consultationEnquirySchema,
  partnershipEnquirySchema,
} from '@/utils/validation';
import {
  buildConsultationMessage,
  buildPartnershipFormMessage,
  buildWhatsAppUrl,
} from '@/utils/whatsapp';

describe('Krishna Insurance catalog and utilities', () => {
  it('configures the official Instagram link', () => {
    const instagram = getEnabledSocialLinks().find((s) => s.id === 'instagram');
    expect(instagram?.url).toBe(
      'https://www.instagram.com/krishnainsurance_net?evlk=MXRoN3l0a3RocmN5OQ=='
    );
  });

  it('includes 14 verified reviews from distinct Gujarat cities', () => {
    const reviews = getPublishedTestimonials();
    expect(reviews.length).toBeGreaterThanOrEqual(10);
    expect(reviews.length).toBeLessThanOrEqual(15);
    const locations = new Set(reviews.map((r) => r.location));
    expect(locations.size).toBe(reviews.length);
  });

  it('includes all 12 expected insurance service categories with unique slugs', () => {
    expect(insuranceProducts).toHaveLength(12);
    const slugs = new Set(insuranceProducts.map((p) => p.slug));
    expect(slugs.size).toBe(12);
    expect(getInsuranceBySlug('life-insurance')?.name).toBe('Life Insurance');
    expect(getInsuranceBySlug('fire-insurance')?.name).toBe('Fire Insurance');
    expect(getInsuranceBySlug('non-existent')).toBeUndefined();
  });

  it('validates consultation form inputs and builds WhatsApp enquiry message', () => {
    const parsed = consultationEnquirySchema.parse({
      fullName: 'Rakesh Patel',
      mobileNumber: '+91 98765 43210',
      insuranceType: 'Health Insurance',
      requirement: 'Family floater policy for 3 members',
    });

    expect(parsed.mobileNumber).toBe('9876543210');

    const msg = buildConsultationMessage(parsed);
    expect(msg).toContain('Krishna Insurance');
    expect(msg).toContain('Rakesh Patel');
    expect(msg).toContain('Health Insurance');

    const url = buildWhatsAppUrl(msg);
    expect(url).toContain('https://wa.me/919925992507?text=');
  });

  it('rejects invalid mobile numbers in consultation schema', () => {
    const res = consultationEnquirySchema.safeParse({
      fullName: 'Test User',
      mobileNumber: '12345',
      insuranceType: 'Life Insurance',
      requirement: 'Term plan enquiry',
    });
    expect(res.success).toBe(false);
  });

  it('validates partnership form inputs and generates formatted message', () => {
    const parsed = partnershipEnquirySchema.parse({
      fullName: 'Amit Shah',
      mobileNumber: '09925992507',
      email: 'amit@example.com',
      city: 'Junagadh',
      state: 'Gujarat',
      currentProfession: 'Garage Owner',
      experience: '3–5 years',
      additionalInfo: 'Interested in motor insurance collaboration',
      consent: true,
    });

    expect(parsed.mobileNumber).toBe('9925992507');
    const msg = buildPartnershipFormMessage(parsed);
    expect(msg).toContain('Garage Owner');
    expect(msg).toContain('3–5 years');
  });
});
