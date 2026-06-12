import { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import AboutArchiveSection from './components/AboutArchiveSection';
import ExperienceTimeline from './components/ExperienceTimeline';
import CapabilitiesCasesSection from './components/CapabilitiesCasesSection';
import CreativeSystemSection from './components/CreativeSystemSection';
import ContactSection from './components/ContactSection';
import CaseModal from './components/CaseModal';
import LandingCover from './components/LandingCover';
import ScrollReveal from './components/ScrollReveal';
import { cases } from './data/cases';
import type { CaseItem } from './types';

function App() {
  const [activeCase, setActiveCase] = useState<CaseItem | null>(null);
  const [showLanding, setShowLanding] = useState(true);
  const orderedCases = useMemo(() => [...cases], []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (reduceMotion.matches || !finePointer.matches) return;

    const handlePointerMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5).toFixed(4);
      const y = (event.clientY / window.innerHeight - 0.5).toFixed(4);
      document.documentElement.style.setProperty('--parallax-x', x);
      document.documentElement.style.setProperty('--parallax-y', y);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  const switchCase = (direction: 'prev' | 'next') => {
    if (!activeCase) return;
    const index = orderedCases.findIndex((item) => item.slug === activeCase.slug);
    const nextIndex =
      direction === 'next'
        ? (index + 1) % orderedCases.length
        : (index - 1 + orderedCases.length) % orderedCases.length;
    setActiveCase(orderedCases[nextIndex]);
  };

  return (
    <div className="min-h-screen text-ink">
      {showLanding && <LandingCover onComplete={() => setShowLanding(false)} />}
      <div id="site-content">
        <Navbar />
        <main>
          <ScrollReveal>
            <AboutArchiveSection />
          </ScrollReveal>
          <ScrollReveal delay={0.04}>
            <ExperienceTimeline />
          </ScrollReveal>
          <ScrollReveal delay={0.04}>
            <CapabilitiesCasesSection onOpenCase={setActiveCase} />
          </ScrollReveal>
          <ScrollReveal delay={0.04}>
            <CreativeSystemSection />
          </ScrollReveal>
          <ScrollReveal delay={0.04}>
            <ContactSection />
          </ScrollReveal>
        </main>
      </div>
      <CaseModal
        activeCase={activeCase}
        onClose={() => setActiveCase(null)}
        onSwitch={switchCase}
      />
    </div>
  );
}

export default App;
