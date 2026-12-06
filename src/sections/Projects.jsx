import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Orbit, Sparkles } from 'lucide-react';
import { GithubIcon } from '../components/Icons';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from '../components/ProjectModal';
import ProjectCover from '../components/ProjectCover';
import { soundEngine } from '../utils/soundEngine';
import { usePrefersReducedMotion } from '../utils/accessibility';

const CATEGORIES = ['All', 'Artificial Intelligence', 'Machine Learning', 'Creative Development'];

function TiltProjectCard({ project, idx, onInspect, reducedMotion }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    if (reducedMotion || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 6, rotateY: x * 6 });
  };

  const handleMouseLeave = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: idx * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition: 'transform 0.25s ease-out',
            }
      }
      className="group rounded-3xl luxury-glass luxury-glass-hover border-white/10 p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden hud-frame"
    >
      <div>
        <ProjectCover theme={project.visualTheme} title={project.title} />

        {/* Header Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-[10px] font-mono uppercase tracking-widest text-accentViolet px-3 py-1 rounded-full bg-accentViolet/10 border border-accentViolet/25">
            {project.highlight}
          </span>
          <span className="text-[10px] font-mono text-accentBlue">{project.status}</span>
        </div>

        {/* Title */}
        <h3 className="text-xl sm:text-2xl font-bold font-display text-white group-hover:text-accentBlue transition-colors mb-2.5">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-xs sm:text-sm text-textMuted font-sans leading-relaxed mb-5">
          {project.shortDesc}
        </p>

        {/* Technology Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white/[0.03] text-accentSilver border border-white/10"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-textMuted hover:text-white transition-colors"
          >
            <GithubIcon className="w-4 h-4 text-accentViolet" />
            <span>GITHUB</span>
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-accentBlue hover:text-white transition-colors"
            >
              <span>LIVE</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playConfirm();
            onInspect(project);
          }}
          className="px-4 py-1.5 rounded-full text-xs font-mono text-white border border-white/15 hover:border-accentViolet/60 hover:bg-accentViolet/15 transition-all flex items-center gap-1.5"
        >
          <Sparkles className="w-3 h-3 text-accentBlue" />
          <span>INSPECT SYSTEM</span>
        </button>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const { projects } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);
  const reducedMotion = usePrefersReducedMotion();

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-12">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-mono uppercase tracking-[0.25em] text-accentViolet mb-2 flex items-center gap-2"
        >
          <Orbit className="w-3.5 h-3.5" />
          <span>05 / DIGITAL LABORATORY</span>
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-luxury-silver"
        >
          FEATURED PROJECTS
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14 }}
          className="text-textMuted text-sm max-w-2xl mt-3 font-sans"
        >
          Systems engineered across computer vision, predictive analytics, recommendation algorithms, and interactive 3D web development.
        </motion.p>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                soundEngine.playTick();
                setSelectedCategory(cat);
              }}
              className={`px-4 py-2 rounded-full text-xs font-mono transition-all ${
                active
                  ? 'bg-white text-darkBg font-bold shadow-luxury'
                  : 'luxury-glass text-textMuted hover:text-white border-white/10'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project, idx) => (
          <TiltProjectCard
            key={project.id}
            project={project}
            idx={idx}
            onInspect={setActiveModalProject}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>

      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
