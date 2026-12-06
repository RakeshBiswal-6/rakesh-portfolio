import React from 'react';

/**
 * Custom architectural SVG visual preview per project so every card has
 * a distinct visual identity without relying on stock photos.
 */
export default function ProjectCover({ theme = 'webgl', title }) {
  return (
    <div className="relative w-full h-44 rounded-2xl overflow-hidden border border-white/10 bg-[#060812] mb-5 group-hover:border-accentViolet/35 transition-colors">
      {/* Subtle Grid */}
      <div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {theme === 'biometric' && (
        <svg viewBox="0 0 400 180" className="w-full h-full relative z-10" aria-label={`${title} visual preview`}>
          <defs>
            <radialGradient id="bioGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#060812" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="180" fill="url(#bioGlow)" />
          {/* Scanner Reticle */}
          <path d="M135 40 H160 M135 40 V65 M265 40 H240 M265 40 V65 M135 140 H160 M135 140 V115 M265 140 H240 M265 140 V115" stroke="#38BDF8" strokeWidth="2" fill="none" />
          {/* Facial Mesh Landmark Graph */}
          <ellipse cx="200" cy="90" rx="34" ry="44" fill="none" stroke="#8B5CF6" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="176" y1="78" x2="224" y2="78" stroke="#38BDF8" strokeWidth="1" opacity="0.7" />
          <line x1="200" y1="62" x2="200" y2="115" stroke="#8B5CF6" strokeWidth="1" opacity="0.7" />
          <polygon points="184,78 216,78 200,98" fill="none" stroke="#A855F7" strokeWidth="1.2" />
          {[
            [184, 78], [216, 78], [200, 98], [188, 112], [212, 112], [200, 58],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="2.8" fill="#38BDF8" />
          ))}
          {/* QR & Geo Nodes */}
          <rect x="34" y="54" width="48" height="48" rx="6" fill="rgba(139,92,246,0.1)" stroke="#8B5CF6" strokeOpacity="0.45" />
          <rect x="44" y="64" width="12" height="12" fill="#38BDF8" opacity="0.7" />
          <rect x="62" y="64" width="10" height="10" fill="#8B5CF6" opacity="0.7" />
          <rect x="44" y="82" width="10" height="10" fill="#8B5CF6" opacity="0.7" />
          <rect x="60" y="80" width="12" height="12" fill="#38BDF8" opacity="0.4" />
          <text x="318" y="75" fill="#94A3B8" fontSize="9" fontFamily="DM Mono, monospace">CV + KERAS</text>
          <text x="318" y="92" fill="#38BDF8" fontSize="9" fontFamily="DM Mono, monospace">QR + GEO</text>
          <text x="318" y="109" fill="#E2E8F0" fontSize="9" fontFamily="DM Mono, monospace">FIREBASE</text>
        </svg>
      )}

      {theme === 'telemetry' && (
        <svg viewBox="0 0 400 180" className="w-full h-full relative z-10" aria-label={`${title} visual preview`}>
          <defs>
            <linearGradient id="aqiWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
          </defs>
          <path d="M 20 125 Q 75 75, 130 105 T 240 65 T 380 85" fill="none" stroke="url(#aqiWave)" strokeWidth="2.5" />
          <path d="M 20 140 Q 90 105, 155 125 T 280 95 T 380 112" fill="none" stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="4 4" />
          {[
            { x: 60, h: 42, lbl: 'PM2.5' },
            { x: 115, h: 64, lbl: 'PM10' },
            { x: 170, h: 35, lbl: 'NO2' },
            { x: 225, h: 52, lbl: 'SO2' },
            { x: 280, h: 46, lbl: 'CO' },
          ].map((b) => (
            <g key={b.lbl}>
              <rect x={b.x} y={145 - b.h} width="22" height={b.h} rx="4" fill="rgba(56,189,248,0.16)" stroke="#38BDF8" strokeOpacity="0.45" />
              <text x={b.x + 11} y="162" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="DM Mono, monospace">
                {b.lbl}
              </text>
            </g>
          ))}
          <text x="320" y="34" fill="#38BDF8" fontSize="9" fontFamily="DM Mono, monospace">RANDOM FOREST</text>
          <text x="320" y="48" fill="#94A3B8" fontSize="9" fontFamily="DM Mono, monospace">SCIKIT-LEARN</text>
        </svg>
      )}

      {theme === 'similarity' && (
        <svg viewBox="0 0 400 180" className="w-full h-full relative z-10" aria-label={`${title} visual preview`}>
          <circle cx="140" cy="90" r="52" fill="none" stroke="#8B5CF6" strokeOpacity="0.3" strokeWidth="1.2" />
          <circle cx="140" cy="90" r="30" fill="none" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.2" />
          <line x1="140" y1="90" x2="188" y2="54" stroke="#38BDF8" strokeWidth="1.8" />
          <line x1="140" y1="90" x2="196" y2="96" stroke="#A855F7" strokeWidth="1.8" />
          <line x1="140" y1="90" x2="165" y2="132" stroke="#94A3B8" strokeOpacity="0.6" strokeWidth="1.2" />
          <circle cx="140" cy="90" r="4.5" fill="#FFFFFF" />
          <circle cx="188" cy="54" r="4" fill="#38BDF8" />
          <circle cx="196" cy="96" r="4" fill="#A855F7" />
          <circle cx="165" cy="132" r="3.5" fill="#94A3B8" />
          {[0, 1, 2].map((idx) => (
            <g key={idx} transform={`translate(245, ${40 + idx * 36})`}>
              <rect width="120" height="26" rx="6" fill="rgba(139,92,246,0.12)" stroke="#8B5CF6" strokeOpacity="0.38" />
              <rect x="8" y="8" width={75 - idx * 14} height="4" rx="2" fill={idx === 0 ? '#38BDF8' : '#A855F7'} />
              <rect x="8" y="16" width="44" height="3" rx="1.5" fill="#475569" />
            </g>
          ))}
          <text x="30" y="32" fill="#94A3B8" fontSize="9" fontFamily="DM Mono, monospace">COSINE SIMILARITY VECTOR SPACE</text>
        </svg>
      )}

      {theme === 'webgl' && (
        <svg viewBox="0 0 400 180" className="w-full h-full relative z-10" aria-label={`${title} visual preview`}>
          <defs>
            <radialGradient id="webglGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#060812" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="180" fill="url(#webglGlow)" />
          <polygon points="200,32 252,62 252,118 200,148 148,118 148,62" fill="rgba(139,92,246,0.1)" stroke="#8B5CF6" strokeWidth="1.5" />
          <polygon points="200,48 238,70 238,110 200,132 162,110 162,70" fill="none" stroke="#38BDF8" strokeWidth="1.2" />
          <line x1="200" y1="32" x2="200" y2="148" stroke="#8B5CF6" strokeOpacity="0.4" />
          <line x1="148" y1="62" x2="252" y2="118" stroke="#38BDF8" strokeOpacity="0.4" />
          <line x1="252" y1="62" x2="148" y2="118" stroke="#38BDF8" strokeOpacity="0.4" />
          <ellipse cx="200" cy="90" rx="88" ry="26" transform="rotate(-14 200 90)" fill="none" stroke="#A855F7" strokeOpacity="0.5" strokeDasharray="4 4" />
          <text x="28" y="32" fill="#38BDF8" fontSize="9" fontFamily="DM Mono, monospace">THREE.JS + R3F</text>
          <text x="28" y="46" fill="#94A3B8" fontSize="9" fontFamily="DM Mono, monospace">GSAP + FRAMER</text>
          <text x="315" y="154" fill="#E2E8F0" fontSize="9" fontFamily="DM Mono, monospace">WEBGL 2.0</text>
        </svg>
      )}
    </div>
  );
}
