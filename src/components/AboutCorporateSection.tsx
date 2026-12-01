import { Building2, Globe, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function AboutCorporateSection() {
  return (
    <section id="about" className="py-16 sm:py-22 border-b border-white/10 bg-[#0A1128]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Studio Mission & Engineering Discipline */}
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs sm:text-sm font-medium text-[#D4AF37]">
              About Company
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Crafted in the UK with Engineering Restraint
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              <strong className="text-white">{siteConfig.studioName}</strong> is the mobile product studio operated
              by <strong className="text-white">{siteConfig.legalEntity}</strong>, a registered United Kingdom
              software company dedicated to building fast, self-contained Native Android applications.
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We build utility, spiritual, wellness, and personal media tools designed to respect device battery,
              storage, and personal privacy. Rather than gating everyday essentials behind mandatory cloud accounts,
              our products prioritize dependable offline execution and transparent permissions.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl bg-[#0F1936] border border-white/10 p-5">
                <p className="font-display text-2xl font-bold text-[#D4AF37] tabular-nums">100%</p>
                <p className="text-sm font-semibold text-white mt-1">Native Android Focus</p>
                <p className="text-xs text-slate-400 mt-1">
                  Tuned for responsive scrolling, home screen widgets, and low memory overhead.
                </p>
              </div>
              <div className="rounded-xl bg-[#0F1936] border border-white/10 p-5">
                <p className="font-display text-2xl font-bold text-[#10B981] tabular-nums">4 Apps</p>
                <p className="text-sm font-semibold text-white mt-1">Active Product Roadmap</p>
                <p className="text-xs text-slate-400 mt-1">
                  1 live on Google Play and 3 upcoming releases in final quality verification.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Corporate & Developer Information Card for Google Play Organization Verification */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#0F1936] border border-[#D4AF37]/30 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
                <div>
                  <p className="text-xs font-medium text-[#10B981]">
                    Google Play Organization Verification
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                    Corporate &amp; Developer Information
                  </h3>
                </div>
                <ShieldCheck className="w-7 h-7 text-[#D4AF37] shrink-0" />
              </div>

              <dl className="divide-y divide-white/10 mt-2">
                <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                  <dt className="flex items-center gap-2 text-xs sm:text-sm text-slate-400">
                    <Building2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Studio Brand Name</span>
                  </dt>
                  <dd className="text-sm font-semibold text-white sm:text-right">
                    {siteConfig.studioName}
                  </dd>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                  <dt className="flex items-center gap-2 text-xs sm:text-sm text-slate-400">
                    <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Registered Legal Entity</span>
                  </dt>
                  <dd className="text-sm font-semibold text-white sm:text-right">
                    {siteConfig.legalEntity}
                  </dd>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                  <dt className="flex items-center gap-2 text-xs sm:text-sm text-slate-400">
                    <Globe className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Country of Incorporation</span>
                  </dt>
                  <dd className="text-sm font-medium text-slate-200 sm:text-right">
                    {siteConfig.jurisdiction}
                  </dd>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5">
                  <dt className="flex items-center gap-2 text-xs sm:text-sm text-slate-400 shrink-0">
                    <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Registered Business Address</span>
                  </dt>
                  <dd className="text-sm font-medium text-slate-200 sm:text-right max-w-xs">
                    {siteConfig.registeredAddress}
                  </dd>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                  <dt className="flex items-center gap-2 text-xs sm:text-sm text-slate-400">
                    <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Official Support Email</span>
                  </dt>
                  <dd className="text-sm font-semibold sm:text-right">
                    <a
                      href={`mailto:${siteConfig.supportEmail}`}
                      className="text-[#D4AF37] hover:underline break-all"
                    >
                      {siteConfig.supportEmail}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
