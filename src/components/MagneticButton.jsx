import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../utils/accessibility';
import { soundEngine } from '../utils/soundEngine';

export default function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  ...props
}) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const reducedMotion = usePrefersReducedMotion();

  const handleMouseMove = (e) => {
    if (reducedMotion || !ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const deltaX = (clientX - (left + width / 2)) * 0.25;
    const deltaY = (clientY - (top + height / 2)) * 0.25;
    setPosition({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

  const handleClick = (e) => {
    soundEngine.playConfirm();
    if (onClick) onClick(e);
  };

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      onClick={handleClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => soundEngine.playTick()}
      animate={reducedMotion ? undefined : { x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, mass: 0.25 }}
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
