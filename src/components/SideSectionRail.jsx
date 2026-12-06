import React, { useEffect, useState } from 'react';

const RAIL_SECTIONS = [
  { id: 'home', label: 'Hero' },
  { id: 'about', label: 'About' },
  { id: 'ai-lab', label: 'AI Lab' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'world', label: '3D World' },
  { id: 'education', label: 'Education' },
  { id: 'creative-lab', label: 'Creative Lab' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
];

export default function SideSectionRail() {
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.4;
      for (let i = RAIL_SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(RAIL_SECTIONS[i].id);
        if (el && y >= el.offsetTop) {
          setActiveId(RAIL_SECTIONS[i].id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      aria-label="Section Quick Navigation"
      className="fixed right-4 top-1/2 -translate-y-1/2 z-30 hidden 2xl:flex flex-col items-end gap-2.5 select-none"
    >
      {RAIL_SECTIONS.map((sec) => {
        const active = activeId === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            aria-label={`Jump to ${sec.label}`}
            className="group flex items-center gap-2.5 py-0.5"
          >
            <span
              className={`text-[10px] font-mono tracking-wider transition-all ${
                active
                  ? 'opacity-100 text-accentBlue'
                  : 'opacity-0 group-hover:opacity-100 text-textMuted'
              }`}
            >
              {sec.label}
            </span>
            <span
              className={`block rounded-full transition-all ${
                active
                  ? 'w-2.5 h-2.5 bg-accentViolet shadow-purple-glow ring-2 ring-accentBlue/40'
                  : 'w-1.5 h-1.5 bg-white/25 group-hover:bg-white/70'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
