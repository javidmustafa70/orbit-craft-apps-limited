import { ArrowLeft, Building2, CheckCircle2, Lock, Mail, Printer, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { AppEmblem } from './AppEmblem';

interface PrivacyPolicyViewProps {
  appId: string;
  onBackHome: () => void;
  onSelectPolicy: (hash: string) => void;
}

export function PrivacyPolicyView({
  appId,
  onBackHome,
  onSelectPolicy,
}: PrivacyPolicyViewProps) {
  const app = siteConfig.apps.find((item) => item.id === appId) ?? siteConfig.apps[0];
  const policy = app.privacyPolicy;

  return (
    <main className="min-h-screen bg-[#0A1128] py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 no-print">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/15 rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
            <span>Back to {siteConfig.studioName}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-white bg-transparent hover:bg-white/5 border border-white/15 rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <Printer className="w-4 h-4 text-[#D4AF37]" />
            <span>Print / Save PDF</span>
          </button>
        </div>

        {/* Switcher Across All 4 App Privacy Policies */}
        <div
          className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#0F1936] border border-white/10 mb-8 no-print"
          role="tablist"
          aria-label="App Privacy Policies"
        >
          {siteConfig.apps.map((item) => {
            const active = item.id === app.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectPolicy(item.privacyHash)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#D4AF37] text-[#0A1128] font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        {/* Policy Document Card */}
        <article className="rounded-2xl bg-[#0F1936] border border-white/12 p-6 sm:p-10 space-y-8 print:bg-white print:text-slate-900 print:border-slate-300">
          {/* Document Header */}
          <header className="pb-6 border-b border-white/10 print:border-slate-200">
            <div className="flex flex-wrap items-center gap-4">
              <AppEmblem appId={app.id} />
              <div>
                <p className="text-xs font-medium text-[#10B981]">
                  Google Play Compliant Privacy Policy
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-white print:text-slate-900 mt-1">
                  {app.name} — Privacy Policy
                </h1>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300 print:text-slate-700 pt-4 border-t border-white/10 print:border-slate-200">
              <div>
                <span className="text-slate-400 block text-xs">Developer / Legal Entity</span>
                <strong className="text-white print:text-slate-900 font-semibold">
                  {siteConfig.legalEntity}
                </strong>
                <span className="block text-xs text-slate-400">({siteConfig.studioName})</span>
              </div>
              <div>
                <span className="text-slate-400 block text-xs">Application Package</span>
                <span className="font-mono-code text-white print:text-slate-900">
                  {app.packageId}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-xs">Effective / Last Updated</span>
                <span className="text-white print:text-slate-900">
                  {policy.effectiveDate} · Updated {policy.lastUpdated}
                </span>
              </div>
            </div>
          </header>

          {/* 1. Overview & Local-First Commitment */}
          <section className="space-y-3">
            <h2 className="font-display text-lg sm:text-xl font-bold text-white print:text-slate-900">
              1. Overview & Privacy Commitment
            </h2>
            <p className="text-sm sm:text-base text-slate-300 print:text-slate-700 leading-relaxed">
              {siteConfig.legalEntity} (trading as {siteConfig.studioName}) built{' '}
              <strong className="text-white print:text-slate-900">{app.name}</strong> as a privacy-first Native
              Android application. {policy.summary}
            </p>
            <div className="rounded-xl bg-[#0A1128] border border-[#10B981]/30 p-4 sm:p-5 print:bg-slate-50 print:border-slate-300">
              <div className="flex items-start gap-3">
                <Lock className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-white print:text-slate-900">
                    Offline & Local-First Storage Guarantee
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 print:text-slate-700 leading-relaxed mt-1">
                    {policy.localFirstCommitment}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Data Safety & Collection Disclosure */}
          <section className="space-y-4">
            <h2 className="font-display text-lg sm:text-xl font-bold text-white print:text-slate-900">
              2. Data Collection & Google Play Data Safety Disclosure
            </h2>
            <div className="space-y-3">
              {policy.dataSafety.map((row) => (
                <div
                  key={row.category}
                  className="rounded-xl bg-[#0A1128]/70 border border-white/10 p-4 print:bg-white print:border-slate-200"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white print:text-slate-900">
                      {row.category}
                    </h3>
                    <span className="text-xs font-medium text-[#10B981] inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{row.collected}</span>
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 print:text-slate-700 leading-relaxed mt-2">
                    {row.details}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Android Permissions & Purpose */}
          <section className="space-y-4">
            <h2 className="font-display text-lg sm:text-xl font-bold text-white print:text-slate-900">
              3. Device Permissions & Purpose
            </h2>
            <p className="text-sm text-slate-300 print:text-slate-700 leading-relaxed">
              {app.name} requests only the minimum Android permissions strictly necessary to perform user-initiated
              features:
            </p>
            <div className="space-y-3">
              {policy.permissions.map((perm) => (
                <div
                  key={perm.permission}
                  className="rounded-xl bg-[#0A1128]/70 border border-white/10 p-4 print:bg-white print:border-slate-200"
                >
                  <p className="font-mono-code text-xs font-medium text-[#D4AF37] print:text-slate-900">
                    {perm.permission}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 print:text-slate-700 leading-relaxed mt-1.5">
                    {perm.purpose}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Third-Party Services & Attribution */}
          <section className="space-y-3">
            <h2 className="font-display text-lg sm:text-xl font-bold text-white print:text-slate-900">
              4. Third-Party Services & API Attributions
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300 print:text-slate-700">
              {policy.thirdPartyServices.map((service) => (
                <li key={service} className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                  <span className="leading-relaxed">{service}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 5. Data Retention, Children's Privacy & UK GDPR Rights */}
          <section className="space-y-4">
            <h2 className="font-display text-lg sm:text-xl font-bold text-white print:text-slate-900">
              5. Data Retention, Children&apos;s Privacy & User Rights
            </h2>
            <div className="space-y-3 text-sm text-slate-300 print:text-slate-700 leading-relaxed">
              <p>
                <strong className="text-white print:text-slate-900">Data Retention & Deletion:</strong> Because{' '}
                {app.name} operates locally on your device, you maintain complete control over your information.
                You can delete saved items directly inside the app or clear all local application data at any time by
                uninstalling {app.name} or clearing app storage in Android Settings.
              </p>
              <p>
                <strong className="text-white print:text-slate-900">Children&apos;s Privacy:</strong> We do not
                knowingly collect personally identifiable information from children under 13 (or the applicable
                minimum age in your jurisdiction). If you believe a child has submitted personal data via direct
                support correspondence, please contact us so we can delete it promptly.
              </p>
              <p>
                <strong className="text-white print:text-slate-900">UK GDPR & International Rights:</strong>{' '}
                {siteConfig.legalEntity} is incorporated in the United Kingdom. Under UK GDPR and applicable
                international privacy frameworks, you have the right to request access, correction, or deletion of
                any personal email correspondence you send to our support team.
              </p>
            </div>
          </section>

          {/* 6. Official Developer Support Contact */}
          <section className="pt-6 border-t border-white/10 print:border-slate-200 space-y-4">
            <h2 className="font-display text-lg sm:text-xl font-bold text-white print:text-slate-900">
              6. Contact & Developer Information
            </h2>
            <p className="text-sm text-slate-300 print:text-slate-700 leading-relaxed">
              For privacy questions, data deletion inquiries, or app support regarding {app.name}, please contact
              our data controller directly:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl bg-[#0A1128]/70 border border-white/10 p-4 print:bg-slate-50 print:border-slate-200">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <Building2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Legal Entity & Registered Address</span>
                </div>
                <p className="font-semibold text-white print:text-slate-900">{siteConfig.legalEntity}</p>
                <p className="text-xs text-slate-300 print:text-slate-700 mt-0.5">
                  Trading as {siteConfig.studioName}
                </p>
                <p className="text-xs text-slate-400 mt-1.5">{siteConfig.registeredAddress}</p>
              </div>

              <div className="rounded-xl bg-[#0A1128]/70 border border-white/10 p-4 print:bg-slate-50 print:border-slate-200">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Official Support Email</span>
                </div>
                <a
                  href={`mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(
                    `${app.name} Privacy Inquiry`
                  )}`}
                  className="font-semibold text-[#D4AF37] hover:underline break-all"
                >
                  {siteConfig.supportEmail}
                </a>
                <p className="text-xs text-slate-400 mt-1.5">
                  Responses typically issued within 1–2 UK business days.
                </p>
              </div>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
