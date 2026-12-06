import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Copy, Check, FileText, GraduationCap, Briefcase, Code2, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const { personal, experiences, projects } = portfolioData;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePdfDownloadCelebration = () => {
    confetti({
      particleCount: 55,
      spread: 55,
      origin: { y: 0.65 },
      colors: ['#8B5CF6', '#38BDF8', '#E2E8F0'],
    });
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl bg-[#090B14] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-luxury z-10 max-h-[90vh] overflow-y-auto hud-frame"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-5 border-b border-white/10">
            <div className="flex items-center gap-3.5">
              {personal.badgeImage ? (
                <img
                  src={personal.badgeImage}
                  alt={personal.name}
                  className="w-12 h-12 rounded-2xl object-cover border border-accentViolet/45 shadow-purple-glow"
                />
              ) : (
                <div className="p-2.5 rounded-xl bg-accentViolet/15 border border-accentViolet/30 text-accentViolet">
                  <FileText className="w-5 h-5" />
                </div>
              )}
              <div>
                <h3 id="resume-modal-title" className="font-display font-bold text-lg sm:text-xl text-white">
                  CURRICULUM VITAE PREVIEW
                </h3>
                <p className="text-xs font-mono text-textMuted">
                  {personal.name} · {personal.location}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="p-2 rounded-xl bg-white/5 text-textMuted hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Structured Resume Preview */}
          <div className="py-6 space-y-5">
            {/* Academic */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-1.5">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-accentBlue">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>EDUCATION</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-white">{personal.education.degree}</h4>
                <span className="text-[11px] font-mono text-accentViolet">{personal.education.period}</span>
              </div>
              <p className="text-xs text-textMuted">
                {personal.education.institution}, {personal.education.location}
              </p>
            </div>

            {/* Experience */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-accentViolet">
                <Briefcase className="w-3.5 h-3.5" />
                <span>VERIFIED EXPERIENCE</span>
              </div>
              {experiences.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-white">{exp.role}</span>
                    <span className="text-[11px] font-mono text-textMuted">{exp.period}</span>
                  </div>
                  <p className="text-xs font-mono text-accentBlue">{exp.organization}</p>
                  <p className="text-xs text-textMuted leading-relaxed">{exp.summary}</p>
                </div>
              ))}
            </div>

            {/* Key Projects */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2.5">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-accentBlue">
                <Code2 className="w-3.5 h-3.5" />
                <span>CORE PROJECTS</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {projects.map((p) => (
                  <div key={p.id} className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                    <div className="text-xs font-semibold text-white">{p.title}</div>
                    <div className="text-[10px] font-mono text-textMuted mt-1">
                      {p.tech.slice(0, 4).join(' · ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Focus */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-textMuted block">
                VERIFIED TECHNICAL STACK
              </span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'Python', 'Java', 'C++', 'JavaScript', 'React.js', 'Node.js',
                  'Tailwind CSS', 'Three.js', 'Machine Learning', 'Deep Learning',
                  'OpenCV', 'Keras', 'Scikit-Learn', 'Firebase', 'SQLite', 'Git & GitHub',
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.04] text-accentSilver border border-white/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center gap-3 justify-between">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full sm:w-auto px-4 py-2.5 rounded-full text-xs font-mono text-accentSilver border border-white/15 hover:border-white/35 transition-all flex items-center justify-center gap-2"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'EMAIL COPIED' : 'COPY EMAIL'}</span>
            </button>

            <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-2.5">
              <a
                href={personal.resumePdfUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-4 py-2.5 rounded-full text-xs font-mono text-accentSilver border border-white/15 hover:border-accentBlue/50 hover:text-white transition-all flex items-center justify-center gap-2"
              >
                <ExternalLink className="w-3.5 h-3.5 text-accentBlue" />
                <span>OPEN PDF</span>
              </a>

              <a
                href={personal.resumePdfUrl}
                download="Rakesh_Biswal_Resume.pdf"
                onClick={handlePdfDownloadCelebration}
                className="w-full sm:w-auto px-5 py-2.5 rounded-full text-xs font-mono font-semibold text-darkBg bg-white hover:bg-accentSilver transition-all flex items-center justify-center gap-2 shadow-luxury"
              >
                <Download className="w-3.5 h-3.5 text-accentViolet" />
                <span>DOWNLOAD PDF</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
