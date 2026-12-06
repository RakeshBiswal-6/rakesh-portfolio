import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Compass, Cpu, Sparkles, MapPin, User } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { personal } = portfolioData;

  const pillars = [
    {
      label: 'WHO I AM',
      icon: User,
      accent: 'text-accentViolet',
      text: personal.about.whoIAm,
    },
    {
      label: 'WHAT I DO',
      icon: Cpu,
      accent: 'text-accentBlue',
      text: personal.about.whatIDo,
    },
    {
      label: 'WHAT DRIVES ME',
      icon: Compass,
      accent: 'text-accentPurple',
      text: personal.about.whatDrivesMe,
    },
  ];

  return (
    <section id="about" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-mono uppercase tracking-[0.25em] text-accentViolet mb-2 flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>01 / DIGITAL IDENTITY</span>
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-luxury-silver"
        >
          ABOUT ME
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Portrait / Digital Identity Dossier Card */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-5 rounded-3xl luxury-glass border-white/10 p-6 sm:p-7 flex flex-col justify-between hud-frame"
        >
          <div>
            <div className="flex items-center justify-between text-[10px] font-mono text-textMuted uppercase tracking-widest mb-4">
              <span>IDENTITY DOSSIER</span>
              <span className="text-accentBlue">VERIFIED PROFILE</span>
            </div>

            {/* Studio Portrait Container (Upper-Torso Crop) */}
            <div className="relative aspect-[4/4] max-h-80 w-full rounded-2xl overflow-hidden border border-white/10 bg-[#060812] flex items-center justify-center mb-5 group">
              {personal.profileImage ? (
                <img
                  src={personal.profileImage}
                  alt={`${personal.name} portrait`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex flex-col items-center text-center px-6">
                  <div className="w-24 h-24 rounded-full border border-accentViolet/45 bg-accentViolet/10 flex items-center justify-center mb-4 shadow-purple-glow">
                    <span className="font-display font-extrabold text-3xl text-gradient-purple">
                      {personal.monogram}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-white tracking-wider">
                    {personal.name.toUpperCase()}
                  </span>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#04050A]/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-accentSilver">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 border border-white/10">
                  <MapPin className="w-3 h-3 text-accentBlue" />
                  {personal.location}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-black/60 border border-white/10 text-accentViolet">
                  {personal.education.period}
                </span>
              </div>
            </div>
          </div>

          {/* Academic Badge */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-1">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-accentBlue">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>ACADEMIC BASE</span>
            </div>
            <h3 className="font-display font-bold text-sm sm:text-base text-white">
              {personal.education.degree}
            </h3>
            <p className="text-xs text-textMuted">
              {personal.education.institution}, {personal.education.location}
            </p>
          </div>
        </motion.div>

        {/* Right: Editorial Narrative & Philosophy */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="p-6 rounded-3xl luxury-glass luxury-glass-hover border-white/10"
              >
                <div className={`flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] mb-2 ${pillar.accent}`}>
                  <Icon className="w-3.5 h-3.5" />
                  <span>{pillar.label}</span>
                </div>
                <p className="text-sm sm:text-base text-accentSilver font-sans leading-relaxed">
                  {pillar.text}
                </p>
              </motion.div>
            );
          })}

          {/* Engineering Philosophy Quote */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="p-6 rounded-3xl bg-gradient-to-r from-accentViolet/10 via-[#0B0E1A] to-accentBlue/10 border border-accentViolet/25"
          >
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-accentBlue block mb-2">
              DEVELOPMENT PHILOSOPHY
            </span>
            <p className="text-xs sm:text-sm text-white/90 font-sans leading-relaxed italic">
              "{personal.about.philosophy}"
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
