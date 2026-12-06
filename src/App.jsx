import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import ScrollProgress from './components/ScrollProgress';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import IsometricHUD from './components/IsometricHUD';
import SideSectionRail from './components/SideSectionRail';
import MarqueeText from './components/MarqueeText';
import ResumeModal from './components/ResumeModal';
import CertificateModal from './components/CertificateModal';

import Hero from './sections/Hero';
import About from './sections/About';
import AILab from './sections/AILab';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import WorldExplorer from './sections/WorldExplorer';
import Education from './sections/Education';
import CreativeLab from './sections/CreativeLab';
import GithubSection from './sections/GithubSection';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import { usePrefersReducedMotion } from './utils/accessibility';

gsap.registerPlugin(ScrollTrigger);

const ThreeCanvas = lazy(() => import('./components/ThreeCanvas'));

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeCertificate, setActiveCertificate] = useState(null);
  const mainRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !mainRef.current) return;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('main > section:not(#home)');
      sections.forEach((sec) => {
        gsap.fromTo(
          sec,
          { opacity: 0.85, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, mainRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div className="min-h-screen bg-[#04050A] text-[#F8FAFC] relative overflow-x-hidden">
      {/* Subtle Digital Grain & Blueprint Grid Backdrop */}
      <div aria-hidden="true" className="fixed inset-0 contour-bg noise-overlay pointer-events-none z-0" />

      {/* Precision Scroll Progress */}
      <ScrollProgress />

      {/* Desktop Custom Reticle Cursor */}
      <CustomCursor />

      {/* Cinematic Intro Sequence (Short & Skippable) */}
      <AnimatePresence>
        {!introDone && <Preloader onComplete={() => setIntroDone(true)} />}
      </AnimatePresence>

      {/* Lazy-Loaded Persistent 3D WebGL Environment */}
      <Suspense fallback={null}>
        <ThreeCanvas />
      </Suspense>

      {/* Futuristic Floating Navigation */}
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      {/* Desktop Telemetry HUD & Side Navigation Rail */}
      <IsometricHUD />
      <SideSectionRail />

      {/* Main Content Flow */}
      <main ref={mainRef} className="relative z-10">
        <Hero onOpenResume={() => setResumeOpen(true)} introReady={introDone} />
        <MarqueeText />
        <About />
        <AILab />
        <Skills />
        <Experience onInspectCertificate={setActiveCertificate} />
        <Projects />
        <WorldExplorer />
        <Education onInspectCertificate={setActiveCertificate} />
        <CreativeLab />
        <GithubSection />
        <Contact />
      </main>

      <Footer />

      {/* Interactive Resume Preview & Real PDF Download Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Full-Screen Certificate Viewer Modal */}
      <CertificateModal
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />
    </div>
  );
}
