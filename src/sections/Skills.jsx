import React, { useState, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { Orbit, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

const Interactive3DObject = lazy(() => import('../components/Interactive3DObject'));

export default function Skills() {
  const { skillCategories } = portfolioData;
  const [selectedDomain, setSelectedDomain] = useState(skillCategories[0].id);
  const [activeTech, setActiveTech] = useState(skillCategories[0].technologies[0]);

  const currentDomain =
    skillCategories.find((d) => d.id === selectedDomain) || skillCategories[0];

  return (
    <section id="skills" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-14">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-mono uppercase tracking-[0.25em] text-accentViolet mb-2 flex items-center gap-2"
        >
          <Orbit className="w-3.5 h-3.5" />
          <span>03 / SOFTWARE ENGINEERING WORKSTATION</span>
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-luxury-silver"
        >
          TECHNICAL ARCHITECTURE
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14 }}
          className="text-textMuted text-sm max-w-xl mt-3 font-sans"
        >
          Categorized software engineering stack, core CS concepts, and verified developer tooling. Select any domain or technology to inspect its 3D module.
        </motion.p>
      </div>

      {/* Domain Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {skillCategories.map((item) => {
          const isActive = selectedDomain === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundEngine.playConfirm();
                setSelectedDomain(item.id);
                setActiveTech(item.technologies[0]);
              }}
              className={`px-4 py-2.5 rounded-full text-xs font-mono tracking-wider transition-all duration-200 flex items-center gap-2 ${
                isActive
                  ? 'bg-white text-darkBg font-bold shadow-luxury'
                  : 'luxury-glass text-textMuted hover:text-white border-white/10'
              }`}
            >
              <span className="text-accentViolet font-semibold">{item.id}.</span>
              <span>{item.domain}</span>
            </button>
          );
        })}
      </div>

      {/* Workstation Split Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: 3D Geometric Inspector + Live Terminal Panel */}
        <motion.div
          key={activeTech.name}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="lg:col-span-5 rounded-3xl luxury-glass border-white/10 p-6 flex flex-col justify-between min-h-[380px] hud-frame"
        >
          <div className="flex items-center justify-between text-[10px] font-mono tracking-widest text-textMuted uppercase">
            <span>3D MODULE INSPECTOR</span>
            <span className="text-accentBlue font-semibold">{activeTech.geometry}</span>
          </div>

          <div className="w-52 h-52 mx-auto relative my-2">
            <Suspense fallback={<div className="w-full h-full rounded-full bg-white/5 animate-pulse" />}>
              <Interactive3DObject
                shape={activeTech.geometry}
                color={currentDomain.accent === 'violet' ? 0xa855f7 : 0x38bdf8}
                size={1.25}
              />
            </Suspense>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
            <h3 className="text-lg font-bold font-display text-white">{activeTech.name}</h3>
            <p className="text-xs text-textMuted font-sans leading-relaxed">
              {activeTech.description}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {activeTech.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-accentViolet/10 text-accentSilver border border-accentViolet/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right: Technology Grid + Domain Code Snippet */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <div className="p-5 rounded-2xl luxury-glass border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono tracking-widest text-accentViolet uppercase block mb-0.5">
                DOMAIN {currentDomain.id}
              </span>
              <h3 className="text-xl font-bold font-display text-white">{currentDomain.domain}</h3>
            </div>
            <span className="text-xs font-mono text-textMuted max-w-xs">
              {currentDomain.shortDesc}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {currentDomain.technologies.map((tech) => {
              const isSelected = activeTech.name === tech.name;
              return (
                <button
                  key={tech.name}
                  type="button"
                  onClick={() => {
                    soundEngine.playTick();
                    setActiveTech(tech);
                  }}
                  className={`p-5 rounded-2xl text-left transition-all duration-200 relative group ${
                    isSelected
                      ? 'luxury-glass border-accentViolet/60 bg-[#15122B] shadow-purple-glow'
                      : 'luxury-glass border-white/10 hover:border-white/25 hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold tracking-wide text-white">
                      {tech.name}
                    </span>
                    <span
                      className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full ${
                        isSelected
                          ? 'bg-accentViolet/25 text-accentSilver border border-accentViolet/40'
                          : 'bg-white/5 text-textMuted'
                      }`}
                    >
                      {tech.geometry}
                    </span>
                  </div>
                  <p className="text-xs text-textMuted font-sans leading-relaxed">
                    {tech.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Interactive Code Workstation Panel */}
          <div className="p-4 rounded-2xl bg-[#05070E] border border-white/10 font-mono text-xs overflow-x-auto">
            <div className="flex items-center justify-between text-[10px] text-textMuted pb-2 mb-2 border-b border-white/5">
              <span className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-accentBlue" />
                <span>workstation_preview</span>
              </span>
              <span className="text-accentViolet">{currentDomain.domain}</span>
            </div>
            <pre className="text-accentSilver whitespace-pre-wrap leading-relaxed">
              <code>{currentDomain.codeSnippet}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
