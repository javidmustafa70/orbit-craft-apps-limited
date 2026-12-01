import { useEffect, useState } from 'react';
import { AboutCorporateSection } from './components/AboutCorporateSection';
import { AppsShowcase } from './components/AppsShowcase';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PrivacyHubSection } from './components/PrivacyHubSection';
import { PrivacyPolicyView } from './components/PrivacyPolicyView';
import { siteConfig } from './config/siteConfig';

function getPolicyIdFromHash(hash: string): string | null {
  const normalized = hash.replace(/^#/, '').toLowerCase();
  const match = siteConfig.apps.find((app) => `privacy-${app.id}` === normalized);
  return match ? match.id : null;
}

export default function App() {
  const [activePolicyId, setActivePolicyId] = useState<string | null>(() =>
    getPolicyIdFromHash(window.location.hash)
  );

  useEffect(() => {
    const handleHashChange = () => {
      const policyId = getPolicyIdFromHash(window.location.hash);
      setActivePolicyId(policyId);
      if (policyId) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenPrivacy = (hash: string) => {
    window.location.hash = hash;
    const policyId = getPolicyIdFromHash(hash);
    setActivePolicyId(policyId);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNavigateSection = (href: string) => {
    const targetId = href.replace(/^#/, '');

    if (activePolicyId !== null) {
      setActivePolicyId(null);
      window.history.replaceState(null, '', href);
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
      return;
    }

    window.history.replaceState(null, '', href);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBackHome = () => {
    setActivePolicyId(null);
    window.history.replaceState(null, '', '#home');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0A1128] text-slate-100">
      <Navbar
        activePolicyId={activePolicyId}
        onNavigateSection={handleNavigateSection}
      />

      {activePolicyId ? (
        <PrivacyPolicyView
          appId={activePolicyId}
          onBackHome={handleBackHome}
          onSelectPolicy={handleOpenPrivacy}
        />
      ) : (
        <main className="flex-1">
          <HeroSection
            onExploreApps={() => handleNavigateSection('#apps')}
            onContactUs={() => handleNavigateSection('#contact')}
          />
          <AppsShowcase onOpenPrivacy={handleOpenPrivacy} />
          <PrivacyHubSection onOpenPrivacy={handleOpenPrivacy} />
          <AboutCorporateSection />
          <ContactSection />
        </main>
      )}

      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenPrivacy={handleOpenPrivacy}
      />
    </div>
  );
}
