import React, { useEffect, useRef, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Mail, Layers, Terminal } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagneticButton from '../components/MagneticButton';
import { portfolioData } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../utils/accessibility';

gsap.registerPlugin(ScrollTrigger);

const HeroPortraitStage = lazy(() => import('../components/HeroPortraitStage'));

export default function Hero({ onOpenResume, introReady = true }) {
  const { personal } = portfolioData;
  const heroRef = useRef(null);
  const typoColRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !heroRef.current || !typoColRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(typoColRef.current, {
        y: -28,
        opacity: 0.72,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Subtle Oversized Editorial Watermark Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-24 left-1/2 -translate-x-1/2 w-full max-w-7xl text-center overflow-hidden opacity-[0.03]"
      >
        <span className="font-display font-extrabold text-[15vw] lg:text-[180px] leading-none tracking-tighter text-white whitespace-nowrap">
          RAKESH BISWAL
        </span>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Asymmetric Editorial Typography & Actions */}
        <div ref={typoColRef} className="lg:col-span-7 flex flex-col items-start text-left order-2 lg:order-1">
          {/* Technical Identity Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={introReady ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.45 }}
            className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full luxury-glass border-white/10 text-[10px] sm:text-[11px] font-mono tracking-widest text-accentSilver mb-5"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{personal.location.toUpperCase()}</span>
            <span className="text-white/20">|</span>
            <span className="text-accentBlue">CUPGS, BPUT</span>
          </motion.div>

          {/* Identity Name */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={introReady ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="mb-3"
          >
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl md:text-[54px] tracking-tight text-luxury-silver leading-none">
              RAKESH BISWAL
            </h1>
          </motion.div>

          {/* Dual Technical Discipline Labels */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={introReady ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="flex flex-wrap items-center gap-2.5 mb-5"
          >
            <span className="px-3 py-1 rounded-md bg-accentViolet/15 border border-accentViolet/35 text-[11px] font-mono tracking-[0.18em] text-accentSilver font-medium">
              SOFTWARE DEVELOPER
            </span>
            <span className="px-3 py-1 rounded-md bg-accentBlue/15 border border-accentBlue/35 text-[11px] font-mono tracking-[0.18em] text-accentBlue font-medium">
              AI / MACHINE LEARNING ENGINEER
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={introReady ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="text-2xl sm:text-4xl md:text-[42px] font-extrabold font-display tracking-tight leading-[1.12] mb-5"
          >
            <span className="text-white block">BUILDING INTELLIGENCE.</span>
            <span className="text-gradient-purple block">CREATING EXPERIENCES.</span>
          </motion.h2>

          {/* Supporting Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={introReady ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.55, delay: 0.26 }}
            className="text-sm sm:text-base text-accentSilver/90 font-sans max-w-xl leading-relaxed mb-8 border-l-2 border-accentViolet/50 pl-4"
          >
            {personal.heroSubtitle}
          </motion.p>

          {/* Action Buttons: EXPLORE MY WORK | VIEW PROJECTS | DOWNLOAD RESUME | LET'S CONNECT */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={introReady ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.55, delay: 0.34 }}
            className="flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              href="#about"
              className="px-5 py-3 rounded-full text-[11px] font-mono tracking-wider font-semibold text-darkBg bg-white hover:bg-accentSilver transition-colors shadow-luxury gap-2 group"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-darkBg group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </MagneticButton>

            <MagneticButton
              href="#projects"
              className="px-5 py-3 rounded-full text-[11px] font-mono tracking-wider text-white luxury-glass border-accentViolet/45 hover:border-accentViolet hover:bg-accentViolet/15 transition-colors gap-2"
            >
              <Layers className="w-3.5 h-3.5 text-accentViolet" />
              <span>VIEW PROJECTS</span>
            </MagneticButton>

            <MagneticButton
              type="button"
              onClick={onOpenResume}
              className="px-5 py-3 rounded-full text-[11px] font-mono tracking-wider text-accentSilver luxury-glass border-white/15 hover:border-accentBlue/50 hover:text-white transition-colors gap-2"
            >
              <Download className="w-3.5 h-3.5 text-accentBlue" />
              <span>DOWNLOAD RESUME</span>
            </MagneticButton>

            <MagneticButton
              href="#contact"
              className="px-5 py-3 rounded-full text-[11px] font-mono tracking-wider text-accentBlue luxury-glass border-accentBlue/30 hover:border-accentBlue hover:bg-accentBlue/10 transition-colors gap-2"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>LET'S CONNECT</span>
            </MagneticButton>
          </motion.div>

          {/* Micro Graphic Telemetry Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={introReady ? { opacity: 1 } : undefined}
            transition={{ delay: 0.48 }}
            className="mt-8 pt-5 border-t border-white/10 w-full max-w-lg flex flex-wrap items-center gap-4 text-[10px] font-mono text-textMuted"
          >
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-accentViolet" />
              <span>PYTHON · REACT · THREE.JS · ML</span>
            </span>
            <span className="text-white/20">/</span>
            <span>B.TECH COMPUTER SCIENCE & ENGINEERING</span>
          </motion.div>
        </div>

        {/* Right: Cinematic 3D Portrait Centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={introReady ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 0.75, delay: 0.14 }}
          className="lg:col-span-5 order-1 lg:order-2 w-full max-w-md mx-auto lg:max-w-none"
        >
          <Suspense
            fallback={
              <div className="w-full h-[430px] sm:h-[520px] lg:h-[590px] rounded-[2rem] luxury-glass border-white/10 flex items-center justify-center">
                <span className="text-xs font-mono text-textMuted">LOADING 3D PORTRAIT STAGE...</span>
              </div>
            }
          >
            <HeroPortraitStage
              cutoutSrc={personal.portraitCutout}
              fallbackSrc={personal.originalPortrait}
              name={personal.name}
              introReady={introReady}
            />
          </Suspense>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={introReady ? { opacity: 1 } : undefined}
        transition={{ delay: 0.6 }}
        className="relative z-10 mt-10 mx-auto inline-flex flex-col items-center gap-1.5 text-[10px] font-mono tracking-[0.22em] text-textMuted hover:text-white transition-colors"
      >
        <span>SCROLL TO EXPLORE</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-3.5 h-3.5 text-accentViolet" />
        </motion.div>
      </motion.a>
    </section>
  );
}
