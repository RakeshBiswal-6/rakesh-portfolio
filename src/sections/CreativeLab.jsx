import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Sliders, RotateCcw } from 'lucide-react';
import { usePrefersReducedMotion } from '../utils/accessibility';
import External3DShowcase from '../components/External3DShowcase';

/**
 * Interactive Flow-Field Particle Canvas (Creative Coding Experiment 01)
 */
function GenerativeFlowCanvas({ frequency, reducedMotion }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -999, y: -999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resize();

    const particles = Array.from({ length: 65 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: 0,
      vy: 0,
      hue: i % 2 === 0 ? '#8B5CF6' : '#38BDF8',
      size: (i % 3) + 1.2,
    }));

    let animId;
    let t = 0;

    const render = () => {
      t += 0.012;
      ctx.fillStyle = 'rgba(4, 5, 10, 0.16)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        const angle =
          Math.sin(p.x * 0.008 * frequency + t) +
          Math.cos(p.y * 0.008 * frequency - t);
        p.vx = Math.cos(angle) * 1.4;
        p.vy = Math.sin(angle) * 1.4;

        if (pointerRef.current.active) {
          const dx = pointerRef.current.x - p.x;
          const dy = pointerRef.current.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 1) {
            p.vx += (dx / dist) * 1.8;
            p.vy += (dy / dist) * 1.8;
          }
        }

        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
        }

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.hue;
        ctx.fill();
      });

      if (!reducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    render();
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [frequency, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        };
      }}
      onMouseLeave={() => {
        pointerRef.current.active = false;
      }}
      className="w-full h-52 rounded-2xl bg-[#04050A] border border-white/10 cursor-crosshair"
    />
  );
}

export default function CreativeLab() {
  const [frequency, setFrequency] = useState(1.4);
  const [waveAmp, setWaveAmp] = useState(24);
  const [typoTilt, setTypoTilt] = useState({ x: 0, y: 0 });
  const reducedMotion = usePrefersReducedMotion();

  const wavePath = Array.from({ length: 42 }, (_, i) => {
    const x = i * 10;
    const y = 60 + Math.sin(i * 0.35 * frequency) * waveAmp;
    return `${i === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`;
  }).join(' ');

  return (
    <section id="creative-lab" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-14">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-mono uppercase tracking-[0.25em] text-accentBlue mb-2 flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>07 / CREATIVE CODING STUDIO</span>
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-luxury-silver"
        >
          CREATIVE VISUAL LAB
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14 }}
          className="text-textMuted text-sm max-w-2xl mt-3 font-sans"
        >
          Interactive creative coding experiments exploring procedural particle fields, parametric wave topologies, and kinetic typography.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Experiment 1: Procedural Particle Flow Field */}
        <div className="rounded-3xl luxury-glass border-white/10 p-6 flex flex-col justify-between space-y-4 hud-frame">
          <div className="flex items-center justify-between text-[10px] font-mono text-textMuted uppercase tracking-widest">
            <span>EXP 01 // FLOW FIELD</span>
            <span className="text-accentBlue">CANVAS 2D</span>
          </div>

          <GenerativeFlowCanvas frequency={frequency} reducedMotion={reducedMotion} />

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-white font-semibold">Attractor Density</span>
              <span className="text-accentViolet">{frequency.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="3.0"
              step="0.1"
              value={frequency}
              onChange={(e) => setFrequency(parseFloat(e.target.value))}
              aria-label="Adjust flow field frequency"
              className="w-full accent-accentViolet cursor-pointer"
            />
            <p className="text-[11px] text-textMuted">
              Hover over the canvas to attract particles through the vector field.
            </p>
          </div>
        </div>

        {/* Experiment 2: Parametric Harmonic Wave */}
        <div className="rounded-3xl luxury-glass border-white/10 p-6 flex flex-col justify-between space-y-4 hud-frame">
          <div className="flex items-center justify-between text-[10px] font-mono text-textMuted uppercase tracking-widest">
            <span>EXP 02 // HARMONIC TOPOLOGY</span>
            <span className="text-accentViolet">PARAMETRIC SVG</span>
          </div>

          <div className="w-full h-52 rounded-2xl bg-[#04050A] border border-white/10 flex items-center justify-center overflow-hidden p-3">
            <svg viewBox="0 0 410 120" className="w-full h-full">
              <defs>
                <linearGradient id="labWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
              </defs>
              <line x1="0" y1="60" x2="410" y2="60" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
              <path d={wavePath} fill="none" stroke="url(#labWaveGrad)" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-white font-semibold flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-accentBlue" />
                <span>Wave Amplitude</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setFrequency(1.4);
                  setWaveAmp(24);
                }}
                className="text-[10px] text-accentBlue hover:text-white inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>
            <input
              type="range"
              min="6"
              max="44"
              step="1"
              value={waveAmp}
              onChange={(e) => setWaveAmp(parseInt(e.target.value, 10))}
              aria-label="Adjust harmonic wave amplitude"
              className="w-full accent-accentBlue cursor-pointer"
            />
            <p className="text-[11px] text-textMuted">
              Real-time trigonometric waveform modulation linked to frequency state.
            </p>
          </div>
        </div>

        {/* Experiment 3: Kinetic Perspective Typography */}
        <div className="rounded-3xl luxury-glass border-white/10 p-6 flex flex-col justify-between space-y-4 hud-frame">
          <div className="flex items-center justify-between text-[10px] font-mono text-textMuted uppercase tracking-widest">
            <span>EXP 03 // KINETIC TYPE</span>
            <span className="text-accentBlue">CSS 3D</span>
          </div>

          <div
            onMouseMove={(e) => {
              if (reducedMotion) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width - 0.5) * 24;
              const y = ((e.clientY - rect.top) / rect.height - 0.5) * -24;
              setTypoTilt({ x, y });
            }}
            onMouseLeave={() => setTypoTilt({ x: 0, y: 0 })}
            className="w-full h-52 rounded-2xl bg-[#04050A] border border-white/10 flex flex-col items-center justify-center overflow-hidden select-none cursor-pointer"
          >
            <div
              style={{
                transform: `perspective(600px) rotateX(${typoTilt.y}deg) rotateY(${typoTilt.x}deg)`,
                transition: 'transform 0.15s ease-out',
              }}
              className="text-center"
            >
              <span className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-gradient-purple block">
                SYNTHESIS
              </span>
              <span className="font-mono text-[10px] tracking-[0.3em] text-accentSilver/70 block mt-1">
                CODE × INTELLIGENCE
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs font-mono text-white font-semibold">
              Spatial Typography Specimen
            </div>
            <p className="text-[11px] text-textMuted">
              Move cursor inside the frame to inspect multi-axis 3D typographic depth.
            </p>
          </div>
        </div>
      </div>

      {/* Spline & Sketchfab Embed Studio */}
      <External3DShowcase />
    </section>
  );
}
