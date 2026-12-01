import { siteConfig } from '../config/siteConfig';
import { LogoMark } from './LogoMark';

interface FooterProps {
  onNavigateSection: (href: string) => void;
  onOpenPrivacy: (hash: string) => void;
}

export function Footer({ onNavigateSection, onOpenPrivacy }: FooterProps) {
  return (
    <footer className="bg-[#060B1A] text-slate-300 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Column 1: Brand & Legal Entity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <LogoMark size="sm" />
              <div>
                <p className="font-display text-base font-bold text-white">
                  {siteConfig.studioName}
                </p>
                <p className="text-xs text-[#D4AF37]">
                  {siteConfig.legalEntity}
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              UK-based mobile software studio crafting fast, privacy-first, offline-capable Native Android
              applications for everyday life, productivity, and entertainment.
            </p>
            <div className="text-xs text-slate-400 space-y-1 pt-1">
              <p>
                <span className="text-slate-300 font-medium">Registered Legal Entity:</span>{' '}
                {siteConfig.legalEntity}
              </p>
              <p>
                <span className="text-slate-300 font-medium">Registered Business Address:</span>{' '}
                {siteConfig.registeredAddress}
              </p>
              <p>
                <span className="text-slate-300 font-medium">Official Support Email:</span>{' '}
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className="text-[#D4AF37] hover:underline"
                >
                  {siteConfig.supportEmail}
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: Studio Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(link.href);
                    }}
                    className="text-slate-400 hover:text-[#D4AF37] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Direct Privacy Policy Links for Play Console Verification */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">
              App Privacy Policies
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {siteConfig.apps.map((app) => (
                <li key={app.id}>
                  <a
                    href={app.privacyHash}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenPrivacy(app.privacyHash);
                    }}
                    className="text-slate-400 hover:text-[#D4AF37] transition-colors inline-flex items-center gap-2"
                  >
                    <span>{app.name} Privacy Policy</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.legalEntity}. All rights reserved.
          </p>
          <p>
            {siteConfig.studioName} is a trading name of {siteConfig.legalEntity} ({siteConfig.jurisdiction}).
          </p>
        </div>
      </div>
    </footer>
  );
}
