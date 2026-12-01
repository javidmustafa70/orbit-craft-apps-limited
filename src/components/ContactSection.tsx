import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Quran Orbit');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.supportEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked in preview
    }
  };

  const buildMailtoHref = () => {
    const subject = `[${siteConfig.studioName}] Inquiry: ${topic}`;
    const body = `Name: ${name}\nReply Email: ${email}\nApp / Topic: ${topic}\n\n${message}`;
    return `mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-22 bg-[#080E21] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Direct Corporate & Support Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#D4AF37] mb-2">
                Contact &amp; Developer Support
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Get in Touch with {siteConfig.studioName}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mt-3">
                For user support, privacy inquiries, or corporate verification correspondence with{' '}
                <strong className="text-white">{siteConfig.legalEntity}</strong>, reach our team directly below.
              </p>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl bg-[#0F1936] border border-white/10 p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-xs font-medium text-slate-400">
                    <Mail className="w-4 h-4 text-[#D4AF37]" />
                    <span>Official Support Email</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#10B981]" />
                        <span className="text-[#10B981]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className="block font-display text-base sm:text-lg font-semibold text-[#D4AF37] hover:underline mt-2 break-all"
                >
                  {siteConfig.supportEmail}
                </a>
              </div>

              <div className="rounded-xl bg-[#0F1936] border border-white/10 p-5">
                <div className="flex items-center gap-2.5 text-xs font-medium text-slate-400">
                  <MapPin className="w-4 h-4 text-[#D4AF37]" />
                  <span>Registered Business Address</span>
                </div>
                <p className="text-sm font-semibold text-white mt-2">
                  {siteConfig.legalEntity}
                </p>
                <p className="text-sm text-slate-300 mt-1">
                  {siteConfig.registeredAddress}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Static-Compatible Support Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#0F1936] border border-white/10 p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#10B981]/15 border border-[#10B981]/35 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6 text-[#10B981]" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Message Ready for Dispatch
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you, {name}. Click below to send your formatted inquiry directly via your email client to{' '}
                    <span className="text-[#D4AF37]">{siteConfig.supportEmail}</span>.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0A1128] bg-[#D4AF37] hover:bg-[#E2BF4C] rounded-lg transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white border border-white/15 rounded-lg transition-colors cursor-pointer"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Smith"
                        className="w-full rounded-lg bg-[#0A1128] border border-white/15 focus:border-[#D4AF37] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-lg bg-[#0A1128] border border-white/15 focus:border-[#D4AF37] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Application or Subject
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-lg bg-[#0A1128] border border-white/15 focus:border-[#D4AF37] px-3.5 py-2.5 text-sm text-white focus:outline-none"
                    >
                      {siteConfig.apps.map((app) => (
                        <option key={app.id} value={app.name}>
                          {app.name} Support
                        </option>
                      ))}
                      <option value="Corporate & Business Verification">
                        Corporate &amp; Business Verification
                      </option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can our team assist you?"
                      className="w-full rounded-lg bg-[#0A1128] border border-white/15 focus:border-[#D4AF37] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none resize-y"
                      required
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-amber-300" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-slate-400">
                      Direct dispatch to {siteConfig.supportEmail}
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0A1128] bg-[#D4AF37] hover:bg-[#E2BF4C] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Send className="w-4 h-4" />
                      <span>Prepare Support Email</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
