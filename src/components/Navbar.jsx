import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Volume2, VolumeX, Download } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

const NAV_ITEMS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'AI Lab', href: '#ai-lab', id: 'ai-lab' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
      const scrollPosition = window.scrollY + 220;

      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileMenuOpen]);

  const toggleSound = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    soundEngine.setMuted(nextMuted);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 pt-4 transition-all duration-300">
      <nav
        aria-label="Primary Navigation"
        className={`max-w-6xl mx-auto rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 transition-all duration-300 ${
          scrolled
            ? 'luxury-glass shadow-luxury border-white/15'
            : 'bg-[#060811]/75 backdrop-blur-md border border-white/10'
        }`}
      >
        {/* Custom RB Monogram & Brand */}
        <a
          href="#home"
          onClick={() => soundEngine.playConfirm()}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accentViolet/20 to-accentBlue/15 border border-accentViolet/40 flex items-center justify-center group-hover:border-accentBlue/70 transition-colors">
            <svg viewBox="0 0 32 32" className="w-5 h-5" aria-hidden="true">
              <path
                d="M4 9V4h5M23 4h5v5M4 23v5h5M23 28h5v-5"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="1.5"
                strokeOpacity="0.6"
              />
              <text
                x="16"
                y="21"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="12"
                fontWeight="800"
                fontFamily="Syne, sans-serif"
              >
                RB
              </text>
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-xs sm:text-sm tracking-wide text-white group-hover:text-accentBlue transition-colors whitespace-nowrap">
              Rakesh Biswal
            </span>
            <span className="text-[9px] font-mono text-textMuted tracking-widest hidden sm:block">
              AI/ML · FULL-STACK
            </span>
          </div>
        </a>

        {/* Desktop Game-Menu Pill Links */}
        <div className="hidden lg:flex items-center gap-0.5 font-mono text-[11px] text-textMuted">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onMouseEnter={() => soundEngine.playTick()}
                onClick={() => soundEngine.playConfirm()}
                className={`relative px-3 py-1.5 rounded-full transition-colors whitespace-nowrap ${
                  isActive ? 'text-white font-medium' : 'hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-white/10 border border-accentViolet/40 -z-10"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right Controls: Sound Toggle + Resume + Mobile Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={muted ? 'Enable interface sound effects' : 'Mute interface sound effects'}
            title={muted ? 'Sound: Off (Optional)' : 'Sound: On'}
            className={`p-2 rounded-full border transition-colors ${
              muted
                ? 'border-white/10 text-textMuted hover:text-white hover:border-white/25'
                : 'border-accentBlue/50 text-accentBlue bg-accentBlue/10'
            }`}
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playConfirm();
              onOpenResume();
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-mono font-semibold text-darkBg bg-white hover:bg-accentSilver transition-all shadow-sm"
          >
            <Download className="w-3 h-3 text-accentViolet" />
            <span>Resume</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playConfirm();
              setMobileMenuOpen((prev) => !prev);
            }}
            className="lg:hidden p-2 rounded-full border border-white/10 text-textMuted hover:text-white hover:border-white/25"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4 text-accentViolet" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Full-Screen Futuristic Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden fixed inset-x-4 top-20 bottom-4 z-50 rounded-3xl luxury-glass border-white/15 p-6 flex flex-col justify-between overflow-y-auto shadow-luxury"
          >
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-accentBlue">
                  NAVIGATION MATRIX
                </span>
                <span className="text-[10px] font-mono text-textMuted">ODISHA, INDIA</span>
              </div>

              <div className="grid grid-cols-1 gap-1.5">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={item.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      onClick={() => {
                        soundEngine.playConfirm();
                        setMobileMenuOpen(false);
                      }}
                      className={`px-4 py-3 rounded-2xl text-sm font-mono flex items-center justify-between transition-all ${
                        isActive
                          ? 'text-white bg-accentViolet/15 border border-accentViolet/40 font-semibold'
                          : 'text-accentSilver hover:text-white hover:bg-white/5 border border-transparent'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-[10px] text-accentBlue">0{idx + 1}</span>
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-textMuted" />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-white/10 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full py-3 rounded-2xl text-xs font-mono font-semibold text-darkBg bg-white hover:bg-accentSilver transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4 text-accentViolet" />
                <span>VIEW & DOWNLOAD RESUME (PDF)</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
