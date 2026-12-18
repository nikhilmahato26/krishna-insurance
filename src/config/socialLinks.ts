import type { SocialLinkItem } from '@/types';

/**
 * Footer social channels (WhatsApp is rendered alongside these in Footer.tsx).
 * Populate official Instagram and Facebook profile URLs once available.
 */
export const socialLinksConfig: SocialLinkItem[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    url: '',
    enabled: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: '',
    enabled: true,
  },
];

export const getEnabledSocialLinks = (): SocialLinkItem[] =>
  socialLinksConfig.filter((item) => item.enabled);
