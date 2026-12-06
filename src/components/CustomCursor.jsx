import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { usePrefersReducedMotion } from '../utils/accessibility';

export default function CustomCursor() {
  const reducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState('default');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 360, damping: 28, mass: 0.45 });
  const ringY = useSpring(cursorY, { stiffness: 360, damping: 28, mass: 0.45 });
  const glowX = useSpring(cursorX, { stiffness: 120, damping: 24, mass: 0.8 });
  const glowY = useSpring(cursorY, { stiffness: 120, damping: 24, mass: 0.8 });

  useEffect(() => {
    if (reducedMotion) {
      setEnabled(false);
      return;
    }
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);
    };

    const handleOver = (e) => {
      const target = e.target;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.getAttribute('role') === 'button' ||
        target.closest('[data-interactive="true"]')
      ) {
        setVariant('hover');
      } else {
        setVariant('default');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [reducedMotion, cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Subtle Ambient Light Following Cursor */}
      <motion.div
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="fixed top-0 left-0 w-72 h-72 rounded-full bg-accentViolet/[0.06] blur-3xl pointer-events-none"
      />

      {/* Precision Outer Reticle */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: variant === 'hover' ? 1.55 : 1,
          borderColor:
            variant === 'hover' ? 'rgba(56, 189, 248, 0.85)' : 'rgba(139, 92, 246, 0.55)',
          backgroundColor:
            variant === 'hover' ? 'rgba(56, 189, 248, 0.08)' : 'rgba(139, 92, 246, 0.04)',
        }}
        transition={{ duration: 0.18 }}
        className="fixed top-0 left-0 w-7 h-7 rounded-full border pointer-events-none"
      />

      {/* Center Micro-Dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: variant === 'hover' ? 0.6 : 1,
          backgroundColor: variant === 'hover' ? '#38BDF8' : '#A855F7',
        }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none"
      />
    </div>
  );
}
