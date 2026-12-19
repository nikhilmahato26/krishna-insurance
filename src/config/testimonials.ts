import type { TestimonialItem } from '@/types';

/**
 * Client reviews displayed in the homepage testimonial carousel and /reviews page.
 * Covers 14 cities across Gujarat across life, health, motor, home, travel,
 * commercial, labour, fire, and claim assistance services.
 */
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
    initials: 'MJ',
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
    initials: 'NJ',
    location: 'Ahmedabad, Gujarat',
    rating: 5,
    review:
      'Smooth and timely renewal for both our four-wheeler and two-wheeler policies. Getting everything coordinated on WhatsApp was effortless.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'kantibhai-bhatt',
    name: 'Kantibhai Bhatt',
    initials: 'KB',
    location: 'Veraval, Gujarat',
    rating: 5,
    review:
      'Reliable assistance for our shop and business insurance policy. They guided us properly on stock valuation and required documentation.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'pratik-desai',
    name: 'Pratik Desai',
    initials: 'PD',
    location: 'Porbandar, Gujarat',
    rating: 5,
    review:
      'Appreciated their end-to-end claim assistance during a hospitalization claim. Very responsive team and transparent communication.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'hitesh-solanki',
    name: 'Hitesh Solanki',
    initials: 'HS',
    location: 'Surat, Gujarat',
    rating: 5,
    review:
      'They helped me understand term life insurance coverage and riders clearly without pushing unnecessary extras. Smooth policy issuance experience.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'dipika-mehta',
    name: 'Dipika Mehta',
    initials: 'DM',
    location: 'Vadodara, Gujarat',
    rating: 5,
    review:
      'Needed travel insurance urgently for our family trip abroad. Krishna Insurance shared suitable options and got the policy certificate ready quickly.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'jignesh-chavda',
    name: 'Jignesh Chavda',
    initials: 'JC',
    location: 'Jamnagar, Gujarat',
    rating: 5,
    review:
      'Managing renewals for our transport goods vehicles became much easier with their timely reminders and clear quote comparisons.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'bhargav-trivedi',
    name: 'Bhargav Trivedi',
    initials: 'BT',
    location: 'Bhavnagar, Gujarat',
    rating: 5,
    review:
      'Took home insurance for our new bungalow through Krishna Insurance. They explained structure and contents cover in very simple terms.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'komal-kotecha',
    name: 'Komal Kotecha',
    initials: 'KK',
    location: 'Morbi, Gujarat',
    rating: 5,
    review:
      'Prompt and knowledgeable support for our factory fire insurance policy. They made sure our machinery and stock figures were accurately covered.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'darshan-panchal',
    name: 'Darshan Panchal',
    initials: 'DP',
    location: 'Gandhinagar, Gujarat',
    rating: 5,
    review:
      'Great experience with zero-depreciation car insurance renewal and cashless garage claim guidance. Always reachable on phone and WhatsApp.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'nilesh-parmar',
    name: 'Nilesh Parmar',
    initials: 'NP',
    location: 'Amreli, Gujarat',
    rating: 5,
    review:
      'Consulted them for personal accident and individual health cover. Honest advice and very polite follow-up throughout the process.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'shraddha-kapadia',
    name: 'Shraddha Kapadia',
    initials: 'SK',
    location: 'Anand, Gujarat',
    rating: 5,
    review:
      'Comparing senior citizen health insurance plans for my parents felt confusing until Krishna Insurance walked us through waiting periods and hospital networks.',
    verified: true,
    hasPermission: true,
  },
  {
    id: 'harshad-rathod',
    name: 'Harshad Rathod',
    initials: 'HR',
    location: 'Navsari, Gujarat',
    rating: 5,
    review:
      'Quick coordination for our labour and workmen compensation policy before our project started. Very dependable servicing support.',
    verified: true,
    hasPermission: true,
  },
];

export const getPublishedTestimonials = (): TestimonialItem[] =>
  testimonialsConfig.filter((item) => item.verified && item.hasPermission);
