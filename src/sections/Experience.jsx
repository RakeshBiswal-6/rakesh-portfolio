import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, Calendar, Award, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience({ onInspectCertificate }) {
  const { experiences, certifications } = portfolioData;

  return (
    <section id="experience" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-mono uppercase tracking-[0.25em] text-accentViolet mb-2 flex items-center gap-2"
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>04 / PROFESSIONAL TRAJECTORY</span>
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-luxury-silver"
        >
          EXPERIENCE & INTERNSHIPS
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14 }}
          className="text-textMuted text-sm max-w-xl mt-3 font-sans"
        >
          Verified internship training, applied machine learning workflows, and engineering responsibilities.
        </motion.p>
      </div>

      {/* Connected Experience Timeline */}
      <div className="relative border-l border-white/15 ml-3 sm:ml-28 space-y-8">
        {experiences.map((exp, idx) => {
          const linkedCert = certifications.find((c) => c.id === exp.certificateId);
          return (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="relative pl-6 sm:pl-10"
            >
              {/* Timeline Node */}
              <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-[#04050A] border-2 border-accentViolet shadow-purple-glow" />

              {/* Period Marker */}
              <div className="sm:absolute sm:-left-28 sm:top-1.5 flex items-center gap-1.5 text-xs font-mono text-accentBlue font-semibold mb-2 sm:mb-0">
                <Calendar className="w-3.5 h-3.5 sm:hidden" />
                <span>{exp.period}</span>
              </div>

              <div className="p-6 sm:p-8 rounded-3xl luxury-glass luxury-glass-hover border-white/10 space-y-5 hud-frame">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-accentViolet px-2.5 py-0.5 rounded-full bg-accentViolet/10 border border-accentViolet/25">
                      {exp.type}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-white mt-2">
                      {exp.role}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-accentBlue mt-0.5">
                      {exp.organization}
                    </p>
                  </div>

                  {linkedCert && onInspectCertificate && (
                    <button
                      type="button"
                      onClick={() => onInspectCertificate(linkedCert)}
                      className="px-4 py-2 rounded-full text-xs font-mono text-accentSilver border border-white/15 hover:border-accentViolet/50 hover:text-white transition-all flex items-center gap-1.5"
                    >
                      <Award className="w-3.5 h-3.5 text-accentViolet" />
                      <span>VIEW CERTIFICATE</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  )}
                </div>

                <p className="text-sm text-accentSilver font-sans leading-relaxed">
                  {exp.summary}
                </p>

                <ul className="space-y-2 pt-2 border-t border-white/5">
                  {exp.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-textMuted">
                      <CheckCircle2 className="w-4 h-4 text-accentBlue shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white/[0.04] text-accentSilver border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
