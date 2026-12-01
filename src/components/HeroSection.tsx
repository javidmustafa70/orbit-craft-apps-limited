import { ArrowRight, Mail, ShieldCheck, Smartphone, WifiOff, Building2 } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { LogoMark } from './LogoMark';

interface HeroSectionProps {
  onExploreApps: () => void;
  onContactUs: () => void;
}

const studioPillars = [
  {
    icon: Smartphone,
    title: 'Native Android',
    detail: 'Engineered with Kotlin & modern Android architecture',
  },
  {
    icon: WifiOff,
    title: 'Offline-First',
    detail: 'Core functionality works reliably without internet',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy by Design',
    detail: 'Zero data brokering and transparent permissions',
  },
  {
    icon: Building2,
    title: 'UK Registered',
    detail: siteConfig.legalEntity,
  },
];

export function HeroSection({ onExploreApps, onContactUs }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/10 bg-[#0A1128]"
    >
      {/* Subtle Architectural Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 75% 20%, rgba(212, 175, 55, 0.10), transparent 65%), radial-gradient(ellipse 55% 45% at 15% 80%, rgba(16, 185, 129, 0.08), transparent 60%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 space-y-10 sm:space-y-12">
        {/* Top Block: Prominent Brand & Verified App Portfolio Card */}
        <div className="rounded-2xl bg-[#0F1936]/90 border border-white/12 p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6 pb-6 border-b border-white/10">
            <LogoMark size="lg" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#10B981]">
                Verified App Portfolio
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                {siteConfig.studioName}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 mt-0.5">
                {siteConfig.legalEntity}
              </p>
              <p className="text-xs sm:text-sm text-slate-400 mt-2">
                4 Native Android Applications · Google Play Publisher
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
            {studioPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl bg-[#0A1128]/70 border border-white/8 p-4"
                >
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                    <Icon className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>{pillar.title}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1.5">
                    {pillar.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Block: Main Headline, Intro & Primary Actions */}
        <div className="max-w-3xl space-y-6">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D4AF37]">
            {siteConfig.legalEntity} · {siteConfig.jurisdiction}
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.1] text-balance">
            Fast, Privacy-First Native Android Applications
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            <strong className="font-semibold text-white">{siteConfig.studioName}</strong> (operated by{' '}
            <strong className="font-semibold text-white">{siteConfig.legalEntity}</strong>) is a UK-based mobile
            software studio crafting dependable, offline-capable Native Android applications for everyday life,
            productivity, and entertainment.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreApps}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#0A1128] bg-[#D4AF37] hover:bg-[#E2BF4C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Explore Our Apps</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onContactUs}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-transparent hover:bg-white/5 border border-[#D4AF37]/45 hover:border-[#D4AF37] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <Mail className="w-4 h-4 text-[#D4AF37]" />
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
