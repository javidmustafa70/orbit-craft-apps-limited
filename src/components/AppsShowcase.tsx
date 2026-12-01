import { CheckCircle2, Clock, ExternalLink, Shield, Check } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { AppEmblem } from './AppEmblem';

interface AppsShowcaseProps {
  onOpenPrivacy: (hash: string) => void;
}

export function AppsShowcase({ onOpenPrivacy }: AppsShowcaseProps) {
  return (
    <section id="apps" className="py-16 sm:py-22 border-b border-white/10 bg-[#0A1128]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs sm:text-sm font-medium text-[#D4AF37] mb-2">
            Android Application Portfolio
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
            Our Apps
          </h2>
          <p className="text-base text-slate-300 leading-relaxed mt-3">
            Four focused Native Android products crafted by {siteConfig.studioName} for spiritual study,
            private document organization, restorative focus, and cinema collecting.
          </p>
        </div>

        {/* 2x2 Responsive App Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {siteConfig.apps.map((app) => {
            const isLive = app.status === 'live';

            return (
              <article
                key={app.id}
                className="flex flex-col justify-between rounded-2xl bg-[#0F1936] border border-white/10 hover:border-[#D4AF37]/40 transition-colors p-6 sm:p-8"
              >
                <div>
                  {/* Card Top Row: Status badge sits above title on mobile/tablet, beside on xl+ */}
                  <div className="flex flex-col-reverse xl:flex-row xl:items-start xl:justify-between gap-3.5 xl:gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <AppEmblem appId={app.id} />
                      <div className="min-w-0">
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                          {app.name}
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {app.category} · Native Android
                        </p>
                      </div>
                    </div>

                    {isLive ? (
                      <span className="self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/35 whitespace-nowrap shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{app.statusLabel}</span>
                      </span>
                    ) : (
                      <span className="self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/35 whitespace-nowrap shrink-0">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{app.statusLabel}</span>
                      </span>
                    )}
                  </div>

                  {/* App Description */}
                  <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed mt-5">
                    {app.description}
                  </p>

                  {/* Key Capabilities */}
                  <ul className="mt-5 pt-5 border-t border-white/10 space-y-2.5">
                    {app.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            isLive ? 'text-[#10B981]' : 'text-[#D4AF37]'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  {isLive && app.googlePlayUrl ? (
                    <a
                      href={app.googlePlayUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0A1128] bg-[#10B981] hover:bg-[#34D399] rounded-lg transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>Get it on Google Play</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-lg whitespace-nowrap shrink-0"
                      aria-label={`${app.name} is coming soon on Google Play`}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>Coming Soon on Google Play</span>
                    </span>
                  )}

                  <a
                    href={app.privacyHash}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenPrivacy(app.privacyHash);
                    }}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#D4AF37]/50 rounded-lg transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    <Shield className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Privacy Policy</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
