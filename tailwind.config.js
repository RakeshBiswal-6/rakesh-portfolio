/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        darkBg: '#04050A',        // Deep Obsidian Black
        darkNavy: '#070913',      // Midnight Graphite
        darkSurface: '#0B0E1A',   // Elevated Surface
        darkCard: '#101424',      // Floating Glass Card
        darkBorder: '#1E2438',    // Subtle Metallic Frame
        accentPurple: '#A855F7',  // Electric Purple
        accentViolet: '#8B5CF6',  // Electric Violet
        accentBlue: '#38BDF8',    // Soft Electric Blue
        neonCyan: '#22D3EE',      // Controlled Cyan
        neonMagenta: '#E879F9',   // Subtle Neural Magenta
        accentSilver: '#E2E8F0',  // Metallic Silver
        textMuted: '#94A3B8',     // Slate Grey
      },
      fontFamily: {
        sans: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
        display: ['Syne', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 24px 60px rgba(0, 0, 0, 0.75), 0 1px 0 rgba(255, 255, 255, 0.06) inset',
        'purple-glow': '0 0 36px rgba(139, 92, 246, 0.22)',
        'blue-glow': '0 0 36px rgba(56, 189, 248, 0.2)',
      },
      animation: {
        'pulse-slow': 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};
