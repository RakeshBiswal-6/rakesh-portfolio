import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Award, ExternalLink, FileCheck2 } from 'lucide-react';

export default function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    if (!certificate) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-modal-title"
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
          className="relative w-full max-w-2xl bg-[#090B14] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-luxury z-10 max-h-[90vh] overflow-y-auto hud-frame"
        >
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-accentBlue">
                {certificate.category} · {certificate.date}
              </span>
              <h3 id="cert-modal-title" className="font-display font-bold text-xl sm:text-2xl text-white mt-1">
                {certificate.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate viewer"
              className="p-2 rounded-xl bg-white/5 text-textMuted hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="py-6 space-y-5">
            {certificate.imageUrl ? (
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/40">
                <img
                  src={certificate.imageUrl}
                  alt={certificate.title}
                  className="w-full h-auto object-contain max-h-[420px]"
                />
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-accentViolet/35 bg-gradient-to-br from-[#0D1020] to-[#060811] p-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-accentViolet/15 border border-accentViolet/30 flex items-center justify-center mx-auto text-accentViolet">
                  <Award className="w-6 h-6" />
                </div>
                <div className="font-display font-bold text-lg text-white">
                  {certificate.title}
                </div>
                <p className="text-xs font-mono text-accentBlue">{certificate.issuer}</p>
                <p className="text-xs text-textMuted max-w-md mx-auto leading-relaxed">
                  {certificate.summary}
                </p>
                <div className="pt-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-textMuted px-3 py-1 rounded-full bg-white/5 border border-white/10">
                    <FileCheck2 className="w-3 h-3 text-accentBlue" />
                    <span>Editable asset slot: attach scan in portfolioData.js (`imageUrl`)</span>
                  </span>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {certificate.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-accentSilver border border-white/10"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
            <span className="text-xs font-mono text-textMuted">{certificate.issuer}</span>
            {certificate.verificationUrl ? (
              <a
                href={certificate.verificationUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full text-xs font-mono font-semibold text-darkBg bg-white hover:bg-accentSilver transition-all flex items-center gap-1.5"
              >
                <span>VERIFY CREDENTIAL</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full text-xs font-mono text-accentSilver border border-white/15 hover:bg-white/5 transition-all"
              >
                CLOSE VIEWER
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
