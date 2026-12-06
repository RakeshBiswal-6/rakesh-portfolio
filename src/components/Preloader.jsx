import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { usePrefersReducedMotion } from '../utils/accessibility';

const STATUS_LINES = [
  'INITIALIZING DIGITAL IDENTITY...',
  'LOADING CREATIVE ENVIRONMENT...',
  'AI SYSTEM ONLINE...',
  'WELCOME TO MY WORLD.',
];

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  const finishIntro = useCallback(() => {
    if (onComplete) onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (reducedMotion) {
      finishIntro();
      return;
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(finishIntro, 320);
          return 100;
        }
        const nextVal = Math.min(prev + 7, 100);
        const idx = Math.min(
          Math.floor((nextVal / 100) * STATUS_LINES.length),
          STATUS_LINES.length - 1
        );
        setStatusIndex(idx);
        return nextVal;
      });
    }, 38);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearInterval(interval);
    };
  }, [reducedMotion, finishIntro]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        y: -24,
        filter: 'blur(10px)',
        transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
      }}
      role="status"
      aria-label="Loading portfolio experience"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#04050A] text-white px-6 select-none overflow-hidden"
    >
      {/* Subtle Ambient Light */}
      <div className="absolute w-[420px] h-[420px] bg-accentViolet/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute w-[340px] h-[340px] bg-accentBlue/10 rounded-full blur-[120px] pointer-events-none bottom-10 right-10" />

      {/* Technical Grid */}
      <div className="absolute inset-0 contour-bg opacity-80 pointer-events-none" />

      {/* Skip Action */}
      <button
        onClick={finishIntro}
        className="absolute top-6 right-6 z-20 px-3.5 py-1.5 rounded-full luxury-glass border-white/10 hover:border-accentViolet/50 text-[11px] font-mono text-textMuted hover:text-white transition-all flex items-center gap-1.5"
      >
        <span>SKIP INTRO</span>
        <ArrowRight className="w-3 h-3 text-accentViolet" />
      </button>

      <div className="relative z-10 w-full max-w-md flex flex-col items-center text-center">
        {/* Animated RB Monogram */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="relative w-20 h-20 rounded-2xl luxury-glass border-accentViolet/40 flex items-center justify-center mb-7 shadow-purple-glow hud-frame"
        >
          <span className="font-display font-extrabold text-2xl tracking-tight text-gradient-purple">
            RB
          </span>
        </motion.div>

        <motion.div
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.45 }}
          className="space-y-1.5 mb-8"
        >
          <span className="text-[10px] uppercase tracking-[0.35em] text-accentBlue font-mono block">
            DIGITAL ENGINEERING INTERFACE
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display text-white">
            RAKESH <span className="text-gradient-purple">BISWAL</span>
          </h1>
        </motion.div>

        {/* Progress Bar & Telemetry */}
        <div className="w-full space-y-2.5">
          <div className="flex justify-between items-center text-[11px] font-mono">
            <span className="text-accentBlue tracking-wider">{STATUS_LINES[statusIndex]}</span>
            <span className="text-white font-semibold tabular-nums">{progress}%</span>
          </div>

          <div className="relative w-full h-[3px] bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-accentViolet via-accentPurple to-accentBlue"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <p className="mt-6 text-[10px] font-mono text-textMuted tracking-[0.22em]">
          AI / ML · FULL-STACK · CREATIVE COMPUTING
        </p>
      </div>
    </motion.div>
  );
}
