import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, CheckCircle2, Eye, Orbit } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

export default function Education({ onInspectCertificate }) {
  const { educationTimeline, certifications } = portfolioData;

  return (
    <section id="education" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-mono uppercase tracking-[0.25em] text-accentViolet mb-2 flex items-center gap-2"
        >
          <Orbit className="w-3.5 h-3.5" />
          <span>06 / CREDENTIALS & MILESTONES</span>
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-luxury-silver"
        >
          EDUCATION & CERTIFICATIONS
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14 }}
          className="text-textMuted text-sm max-w-xl mt-3 font-sans"
        >
          Academic foundation in Computer Science & Engineering, hackathon participation, and verified technical training credentials.
        </motion.p>
      </div>

      {/* Academic & Hackathon Milestones */}
      <div className="relative border-l border-white/15 ml-3 sm:ml-28 space-y-8 mb-20">
        {educationTimeline.map((item, index) => {
          const Icon = item.type === 'Education' ? GraduationCap : Award;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative pl-6 sm:pl-10"
            >
              <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-[#04050A] border-2 border-accentBlue shadow-blue-glow" />

              <div className="sm:absolute sm:-left-28 sm:top-1.5 text-xs font-mono text-accentViolet font-semibold mb-2 sm:mb-0">
                {item.period}
              </div>

              <div className="p-6 rounded-3xl luxury-glass luxury-glass-hover border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-accentSilver px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10">
                    <Icon className="w-3 h-3 text-accentBlue" />
                    {item.type}
                  </span>
                  <span className="text-xs font-mono text-textMuted">{item.institution}</span>
                </div>

                <h3 className="text-xl font-bold font-display text-white mb-2">{item.title}</h3>

                <p className="text-xs sm:text-sm text-accentSilver leading-relaxed font-sans mb-4">
                  {item.summary}
                </p>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-white/5">
                  {item.details.map((detail) => (
                    <span
                      key={detail}
                      className="inline-flex items-center gap-1.5 text-[11px] font-mono text-textMuted bg-white/[0.02] px-2.5 py-1 rounded-lg border border-white/5"
                    >
                      <CheckCircle2 className="w-3 h-3 text-accentViolet" />
                      <span>{detail}</span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Certifications & Training Gallery */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-accentBlue block">
              CREDENTIAL ARCHIVE
            </span>
            <h3 className="text-2xl font-display font-bold text-white mt-1">
              Certifications & Training
            </h3>
          </div>
          <span className="text-[11px] font-mono text-textMuted hidden sm:block">
            Click any card to inspect credential
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <motion.button
              key={cert.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              onClick={() => {
                soundEngine.playConfirm();
                if (onInspectCertificate) onInspectCertificate(cert);
              }}
              className="text-left p-6 rounded-3xl luxury-glass luxury-glass-hover border-white/10 flex flex-col justify-between group hud-frame"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-accentBlue px-2.5 py-0.5 rounded-full bg-accentBlue/10 border border-accentBlue/25">
                    {cert.category}
                  </span>
                  <span className="text-[11px] font-mono text-textMuted">{cert.date}</span>
                </div>

                <h4 className="text-lg font-display font-bold text-white group-hover:text-accentViolet transition-colors mb-1.5">
                  {cert.title}
                </h4>

                <p className="text-xs font-mono text-accentSilver/80 mb-3">{cert.issuer}</p>

                <p className="text-xs text-textMuted leading-relaxed mb-4">{cert.summary}</p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-accentSilver">
                <span>{cert.skills.slice(0, 2).join(' · ')}</span>
                <span className="inline-flex items-center gap-1 text-accentBlue group-hover:text-white">
                  <Eye className="w-3.5 h-3.5" />
                  <span>INSPECT</span>
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
