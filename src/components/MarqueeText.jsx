import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Code2, Brain, Cpu, Layers } from 'lucide-react';
import { usePrefersReducedMotion } from '../utils/accessibility';

export default function MarqueeText() {
  const reducedMotion = usePrefersReducedMotion();

  const items = [
    { text: 'ARTIFICIAL INTELLIGENCE & ML', icon: Brain },
    { text: 'FULL-STACK ENGINEERING', icon: Code2 },
    { text: 'THREE.JS & WEBGL WORLDS', icon: Sparkles },
    { text: 'COMPUTER VISION & DATA', icon: Cpu },
    { text: 'SYSTEM ARCHITECTURE', icon: Layers },
  ];

  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden py-5 border-y border-white/[0.06] bg-[#060811]/70 backdrop-blur-md select-none"
    >
      <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#04050A] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#04050A] to-transparent z-10 pointer-events-none" />

      <div className="flex w-max">
        <motion.div
          animate={reducedMotion ? undefined : { x: ['0%', '-50%'] }}
          transition={
            reducedMotion
              ? undefined
              : { repeat: Infinity, ease: 'linear', duration: 28 }
          }
          className="flex items-center gap-8 whitespace-nowrap pr-8"
        >
          {[...items, ...items, ...items].map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="flex items-center gap-4 group">
                <span className="font-display font-bold text-sm sm:text-lg tracking-[0.14em] text-textMuted group-hover:text-white transition-colors">
                  {item.text}
                </span>
                <Icon className="w-4 h-4 text-accentViolet/80 group-hover:text-accentBlue transition-colors" />
                <span className="text-white/15 font-mono text-xs">/</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
