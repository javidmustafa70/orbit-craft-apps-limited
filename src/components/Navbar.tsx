import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { LogoMark } from './LogoMark';

interface NavbarProps {
  activePolicyId: string | null;
  onNavigateSection: (href: string) => void;
}

export function Navbar({ activePolicyId, onNavigateSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigateSection(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0A1128]/95 backdrop-blur-md border-b border-white/10 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 h-18 sm:h-20">
          {/* Left: Studio Emblem + Brand Name & Corporate Sub-label */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center gap-3.5 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-xl pr-2"
          >
            <LogoMark size="nav" />
            <div className="flex flex-col leading-tight">
              <span className="font-display text-base sm:text-lg font-bold tracking-tight text-white group-hover:text-[#D4AF37] transition-colors whitespace-nowrap">
                {siteConfig.studioName}
              </span>
              <span className="text-[11px] font-medium text-[#D4AF37]/90 whitespace-nowrap">
                {siteConfig.subLabel}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {siteConfig.navLinks.map((link) => {
              const isPolicyNavActive = activePolicyId !== null && link.href === '#privacy-policies';
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`group relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded ${
                    isPolicyNavActive
                      ? 'text-[#D4AF37]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#D4AF37] transition-transform duration-200 origin-left ${
                      isPolicyNavActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/10 text-slate-200 hover:text-white hover:border-[#D4AF37]/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            className="lg:hidden py-4 border-t border-white/10 flex flex-col gap-1"
            aria-label="Mobile navigation"
          >
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="px-3 py-3 text-sm font-medium text-slate-200 hover:text-[#D4AF37] hover:bg-white/5 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
