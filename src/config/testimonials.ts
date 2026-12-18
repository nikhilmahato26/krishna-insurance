import type { TestimonialItem } from '@/types';

export const testimonialsConfig: TestimonialItem[] = [
  {
    id: 'rakesh-patel',
    name: 'Rakesh Patel',
    initials: 'R',
    location: 'Junagadh, Gujarat',
    rating: 5,
    review:
      'Very good support and quick policy process. Highly recommended for insurance services.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'manish-jadeja',
    name: 'Manish Jadeja',
    initials: 'M',
    location: 'Rajkot, Gujarat',
    rating: 5,
    review:
      'Got clear guidance while choosing our family health insurance plan. They compared options patiently and explained all coverage terms.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'neha-joshi',
    name: 'Neha Joshi',
    initials: 'N',
    location: 'Junagadh, Gujarat',
    rating: 5,
    review:
      'Smooth and timely renewal for both our four-wheeler and two-wheeler policies. Getting everything coordinated on WhatsApp was effortless.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'kantibhai-bhatt',
    name: 'Kantibhai Bhatt',
    initials: 'K',
    location: 'Veraval, Gujarat',
    rating: 5,
    review:
      'Reliable assistance for our shop and fire insurance policy. They guided us properly on coverage valuation and required documentation.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'pratik-desai',
    name: 'Pratik Desai',
    initials: 'P',
    location: 'Porbandar, Gujarat',
    rating: 5,
    review:
      'Appreciated their end-to-end claim assistance during a hospitalization claim. Very responsive team and transparent communication.',
    verified: true,
    hasPermission: true,
  },
];

export const getPublishedTestimonials = (): TestimonialItem[] =>
  testimonialsConfig.filter((item) => item.verified && item.hasPermission);
