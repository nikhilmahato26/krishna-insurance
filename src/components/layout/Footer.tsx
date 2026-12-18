import React from 'react';
import { Link } from 'react-router-dom';
import { Info, Mail, MapPin, Phone } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { getEnabledSocialLinks } from '@/config/socialLinks';
import { BrandLogo } from '@/components/common/BrandLogo';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { buildDefaultWhatsAppMessage, buildWhatsAppUrl } from '@/utils/whatsapp';

const SocialBadgeIcon: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
        </svg>
      );
    default:
      return null;
  }
};

const socialColors: Record<string, string> = {
  instagram: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]',
  facebook: 'bg-[#1877F2]',
};

export const Footer: React.FC = () => {
  const enabledSocials = getEnabledSocialLinks();
  const whatsappUrl = buildWhatsAppUrl(buildDefaultWhatsAppMessage());

  return (
    <footer className="bg-gradient-to-b from-[#002B36] to-[#001E29] text-slate-200 pb-24 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
        {/* Top Brand + Summary + WhatsApp Pill */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-8 border-b border-white/10">
          <div className="space-y-2.5">
            <Link to="/" aria-label="Krishna Insurance Home" className="inline-block">
              <BrandLogo variant="dark" />
            </Link>
            <p className="text-sm font-medium text-slate-200">
              {businessConfig.footerSummary}
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white font-bold text-sm px-5 py-2.5 shadow-md transition-colors tabular-nums self-start md:self-auto"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>{businessConfig.phoneDisplay}</span>
          </a>
        </div>

        {/* Main Columns matching mockup: Quick Links | Support | Contact Us + Follow Us */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-8">
          {/* Quick Links */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="font-heading text-base font-bold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Insurance Plans', to: '/insurance' },
                { label: 'Collaboration', to: '/collaboration' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#00CFC1] transition-colors"
                  >
                    <span className="text-[#00CFC1]" aria-hidden="true">
                      ›
                    </span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="font-heading text-base font-bold text-white mb-4">
              Support
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Reviews', to: '/reviews' },
                { label: 'FAQ', to: '/faq' },
                { label: 'Policy Servicing', to: '/policy-servicing' },
                { label: 'Claim Assistance', to: '/claim-assistance' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#00CFC1] transition-colors"
                  >
                    <span className="text-[#00CFC1]" aria-hidden="true">
                      ›
                    </span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us Box + Follow Us */}
          <div className="col-span-2 lg:col-span-6 space-y-5">
            <div className="rounded-2xl border border-[#00CFC1]/25 bg-[#001E29]/60 p-5 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-heading text-base font-bold text-white">
                  Contact Us
                </h3>
                <span className="inline-flex items-center rounded-full bg-[#00875F]/25 border border-[#00CFC1]/30 px-3 py-0.5 text-[11px] font-semibold text-[#00CFC1]">
                  Junagadh Desk
                </span>
              </div>

              <ul className="space-y-3 text-sm text-slate-200">
                <li>
                  <a
                    href={businessConfig.phoneHref}
                    className="inline-flex items-center gap-2.5 hover:text-[#00CFC1] transition-colors"
                  >
                    <Phone
                      className="w-4 h-4 text-[#00CFC1] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-semibold tabular-nums">
                      {businessConfig.phoneDisplay}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={businessConfig.emailHref}
                    className="inline-flex items-center gap-2.5 hover:text-[#00CFC1] transition-colors break-all"
                  >
                    <Mail
                      className="w-4 h-4 text-[#00CFC1] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{businessConfig.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={businessConfig.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2.5 hover:text-[#00CFC1] transition-colors"
                  >
                    <MapPin
                      className="w-4 h-4 text-[#00CFC1] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{businessConfig.address.shortAddress}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="font-heading text-sm font-bold text-white">
                  Follow Us:
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Krishna Insurance WhatsApp"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white hover:scale-105 transition-transform shadow-sm"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                  </a>

                  {enabledSocials.map((social) => {
                    const hasRealUrl = social.url.trim().length > 0;
                    return hasRealUrl ? (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-white hover:scale-105 transition-transform shadow-sm ${
                          socialColors[social.id] ?? 'bg-white/15'
                        }`}
                      >
                        <SocialBadgeIcon id={social.id} />
                      </a>
                    ) : (
                      <Link
                        key={social.id}
                        to="/contact"
                        aria-label={`${social.label} — Contact Krishna Insurance`}
                        title={`${social.label} profile coming soon`}
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-white hover:scale-105 transition-transform shadow-sm ${
                          socialColors[social.id] ?? 'bg-white/15'
                        }`}
                      >
                        <SocialBadgeIcon id={social.id} />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Important Disclaimer Box matching uploaded image */}
        <div className="rounded-xl bg-white text-[#101828] border border-slate-200 px-4 py-3.5 shadow-sm mb-6">
          <div className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed text-[#475467]">
            <Info
              className="w-4 h-4 text-[#00875F] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p>
              <strong className="font-bold text-[#002B36]">
                Important Disclaimer :{' '}
              </strong>
              {businessConfig.disclaimer}
            </p>
          </div>
        </div>

        {/* Bottom Legal Links + Records Footnote + Copyright */}
        <div className="pt-4 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-300">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/privacy-policy"
              className="hover:text-[#00CFC1] transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <Link
              to="/terms-and-conditions"
              className="hover:text-[#00CFC1] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <Link
              to="/grievance"
              className="hover:text-[#00CFC1] transition-colors"
            >
              Grievance
            </Link>
          </div>

          <p className="text-center text-xs text-slate-300">
            {businessConfig.recordsFootnote}
          </p>

          <p className="text-center text-xs text-slate-300">
            © {businessConfig.copyrightYear} {businessConfig.name}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
