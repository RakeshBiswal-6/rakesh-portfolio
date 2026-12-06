import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';

const SECTION_ZONES = [
  { id: 'home', code: '00', label: 'HERO CORE' },
  { id: 'about', code: '01', label: 'IDENTITY' },
  { id: 'ai-lab', code: '02', label: 'AI / ML LAB' },
  { id: 'skills', code: '03', label: 'ENGINEERING' },
  { id: 'experience', code: '04', label: 'EXPERIENCE' },
  { id: 'projects', code: '05', label: 'PROJECTS' },
  { id: 'world', code: '06', label: '3D WORLD' },
  { id: 'education', code: '07', label: 'CREDENTIALS' },
  { id: 'creative-lab', code: '08', label: 'CREATIVE LAB' },
  { id: 'github', code: '09', label: 'TELEMETRY' },
  { id: 'contact', code: '10', label: 'TERMINAL' },
];

export default function IsometricHUD() {
  const { personal } = portfolioData;
  const [fps, setFps] = useState(60);
  const [activeZone, setActiveZone] = useState(SECTION_ZONES[0]);

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let animId;

    const calculateFps = (now) => {
      frameCount++;
      if (now - lastTime >= 1000) {
        setFps(Math.min(Math.round((frameCount * 1000) / (now - lastTime)), 60));
        frameCount = 0;
        lastTime = now;
      }
      animId = requestAnimationFrame(calculateFps);
    };

    animId = requestAnimationFrame(calculateFps);
    return () => cancelAnimationFrame(animId);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const pos = window.scrollY + window.innerHeight * 0.4;
      for (let i = SECTION_ZONES.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_ZONES[i].id);
        if (el && pos >= el.offsetTop) {
          setActiveZone(SECTION_ZONES[i]);
          break;
        }
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <aside
      aria-label="System Telemetry HUD"
      className="fixed bottom-5 left-5 right-5 z-30 pointer-events-none hidden lg:flex items-center justify-between select-none text-[10px] font-mono text-textMuted"
    >
      {/* Left: Active Zone & FPS Telemetry */}
      <div className="flex items-center gap-3 pointer-events-auto luxury-glass px-4 py-2 rounded-full border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accentBlue" />
          <span className="text-accentSilver tracking-wider">
            ZONE {activeZone.code} · {activeZone.label}
          </span>
        </div>
        <span className="text-white/20">|</span>
        <div className="flex items-center gap-1 tabular-nums">
          <span className="text-white font-semibold">{fps}</span>
          <span className="text-textMuted">FPS</span>
        </div>
      </div>

      {/* Center: Compact Quick Jump Nodes */}
      <div className="pointer-events-auto hidden xl:flex items-center gap-1 luxury-glass px-3 py-1.5 rounded-full border-white/10">
        {[
          { label: 'AI LAB', href: '#ai-lab' },
          { label: 'SKILLS', href: '#skills' },
          { label: 'PROJECTS', href: '#projects' },
          { label: '3D WORLD', href: '#world' },
          { label: 'CONTACT', href: '#contact' },
        ].map((node) => (
          <a
            key={node.label}
            href={node.href}
            className="px-2.5 py-1 rounded-full tracking-wider text-textMuted hover:text-white hover:bg-white/5 transition-colors"
          >
            {node.label}
          </a>
        ))}
      </div>

      {/* Right: Academic / Engineering Identity Indicator */}
      <div className="pointer-events-auto">
        <a
          href="#contact"
          className="flex items-center gap-2 luxury-glass px-4 py-2 rounded-full border-white/10 hover:border-accentViolet/45 text-accentSilver hover:text-white transition-all shadow-luxury"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="tracking-wider font-medium">{personal.statusLabel}</span>
        </a>
      </div>
    </aside>
  );
}
