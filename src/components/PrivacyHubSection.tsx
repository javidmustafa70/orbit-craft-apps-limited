import { ArrowUpRight, Lock, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface PrivacyHubSectionProps {
  onOpenPrivacy: (hash: string) => void;
}

export function PrivacyHubSection({ onOpenPrivacy }: PrivacyHubSectionProps) {
  return (
    <section
      id="privacy-policies"
      className="py-16 sm:py-22 border-b border-white/10 bg-[#080E21]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Explanatory Column */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs sm:text-sm font-medium text-[#10B981]">
              Google Play Data Safety & Transparency
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Dedicated App Privacy Policies
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Every application published by <strong className="text-white">{siteConfig.legalEntity}</strong>{' '}
              maintains a permanent, ad-free, app-specific Privacy Policy URL detailing Data Safety
              practices, Android permission purposes, and local-first storage commitments.
            </p>

            <div className="rounded-xl bg-[#0F1936] border border-white/10 p-5 mt-4 space-y-2.5">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                <Lock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Offline & Local-First Standard</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Across our portfolio—especially <strong className="text-white">Smart Wallet Pro</strong>—personal
                family documents, IDs, passports, certificates, and bills stay strictly on the user&apos;s
                own device and are never sold, shared, or uploaded to external servers.
              </p>
            </div>
          </div>

          {/* Right 4-Policy Direct Directory */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {siteConfig.apps.map((app) => (
              <a
                key={app.id}
                href={app.privacyHash}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenPrivacy(app.privacyHash);
                }}
                className="group rounded-xl bg-[#0F1936] border border-white/10 hover:border-[#D4AF37]/50 p-5 transition-colors flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#10B981]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Play Console Ready</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#D4AF37] transition-colors shrink-0" />
                  </div>

                  <h3 className="font-display text-lg font-bold text-white mt-3 group-hover:text-[#D4AF37] transition-colors">
                    {app.name} Privacy Policy
                  </h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed line-clamp-2">
                    {app.privacyPolicy.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="font-mono-code text-slate-400 truncate">
                    {app.privacyHash}
                  </span>
                  <span className="font-semibold text-[#D4AF37] whitespace-nowrap shrink-0 ml-2">
                    Read Policy
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
