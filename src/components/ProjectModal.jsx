import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Layers, CheckCircle2, Cpu } from 'lucide-react';
import { GithubIcon } from './Icons';
import ProjectCover from './ProjectCover';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          className="relative w-full max-w-2xl bg-[#090B14] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-luxury z-10 max-h-[90vh] overflow-y-auto hud-frame"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-accentBlue px-2.5 py-0.5 rounded-full bg-accentBlue/10 border border-accentBlue/25">
                  {project.category}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-accentViolet px-2.5 py-0.5 rounded-full bg-accentViolet/10 border border-accentViolet/25">
                  {project.status}
                </span>
              </div>
              <h3 id="project-modal-title" className="font-display font-bold text-2xl sm:text-3xl text-white">
                {project.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="p-2 rounded-xl bg-white/5 text-textMuted hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="py-6 space-y-6">
            <ProjectCover theme={project.visualTheme} title={project.title} />

            <p className="text-accentSilver text-sm leading-relaxed font-sans">
              {project.fullDesc}
            </p>

            {/* Problem & Solution */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-widest text-accentViolet block mb-1.5">
                  PROBLEM STATEMENT
                </span>
                <p className="text-xs text-textMuted leading-relaxed">{project.problem}</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-widest text-accentBlue block mb-1.5">
                  ENGINEERED SOLUTION
                </span>
                <p className="text-xs text-textMuted leading-relaxed">{project.solution}</p>
              </div>
            </div>

            {/* Architecture Flow */}
            <div className="p-4 rounded-2xl bg-[#05070E] border border-white/10">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-accentSilver mb-2">
                <Cpu className="w-3.5 h-3.5 text-accentBlue" />
                <span>SYSTEM ARCHITECTURE FLOW</span>
              </div>
              <p className="text-xs font-mono text-accentBlue leading-relaxed">
                {project.architecture}
              </p>
            </div>

            {/* Key Features */}
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-textMuted block mb-2.5">
                KEY FEATURES
              </span>
              <ul className="space-y-2">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-xs text-accentSilver">
                    <CheckCircle2 className="w-4 h-4 text-accentViolet shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div>
              <span className="text-[10px] font-mono text-textMuted uppercase tracking-widest flex items-center gap-1.5 mb-2.5">
                <Layers className="w-3.5 h-3.5 text-accentBlue" />
                <span>TECHNOLOGY STACK</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-accentSilver border border-white/10"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[11px] font-mono text-textMuted">
              {project.liveUrl
                ? 'Source & Live link verified'
                : 'Live demo URL can be added in portfolioData.js'}
            </span>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-full text-xs font-mono text-accentSilver border border-white/15 hover:border-accentViolet/50 hover:bg-white/5 transition-all flex items-center gap-2"
              >
                <GithubIcon className="w-3.5 h-3.5 text-accentViolet" />
                <span>GITHUB REPOSITORY</span>
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-full text-xs font-mono font-semibold text-darkBg bg-white hover:bg-accentSilver transition-all flex items-center gap-2"
                >
                  <span>LIVE DEMO</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
