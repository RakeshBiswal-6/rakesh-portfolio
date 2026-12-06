import React, { useState, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { Brain, Database, Cpu, ArrowRight, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

const NeuralPipeline3D = lazy(() => import('../components/NeuralPipeline3D'));

export default function AILab() {
  const { aiLab } = portfolioData;
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const currentStage = aiLab.pipelineStages[activeStageIdx];

  const categoryIcons = {
    'ai-core': Brain,
    'data-analytics': Database,
    'model-dev': Cpu,
  };

  return (
    <section id="ai-lab" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-mono uppercase tracking-[0.25em] text-accentBlue mb-2 flex items-center gap-2"
        >
          <Brain className="w-3.5 h-3.5" />
          <span>02 / AI & MACHINE LEARNING LABORATORY</span>
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-luxury-silver"
        >
          INTELLIGENT SYSTEMS LAB
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14 }}
          className="text-textMuted text-sm max-w-2xl mt-3 font-sans"
        >
          Interactive architecture of the end-to-end machine learning workflow applied across computer vision, environmental forecasting, and similarity engines.
        </motion.p>
      </div>

      {/* Interactive 5-Stage ML Pipeline Selector */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {aiLab.pipelineStages.map((stage, idx) => {
          const isActive = idx === activeStageIdx;
          return (
            <React.Fragment key={stage.step}>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playConfirm();
                  setActiveStageIdx(idx);
                }}
                className={`px-4 py-2 rounded-full text-[11px] font-mono tracking-wider transition-all flex items-center gap-2 ${
                  isActive
                    ? 'bg-white text-darkBg font-bold shadow-luxury'
                    : 'luxury-glass text-textMuted hover:text-white border-white/10'
                }`}
              >
                <span className={isActive ? 'text-accentViolet' : 'text-accentBlue'}>
                  {stage.step}
                </span>
                <span>{stage.name}</span>
              </button>
              {idx < aiLab.pipelineStages.length - 1 && (
                <ArrowRight className="w-3.5 h-3.5 text-white/20 hidden md:block" />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* 3D Neural Network + Pipeline Stage Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-stretch">
        <div className="lg:col-span-6 rounded-3xl luxury-glass border-white/10 p-5 flex flex-col justify-between min-h-[300px] hud-frame">
          <div className="flex items-center justify-between text-[10px] font-mono text-textMuted uppercase tracking-widest">
            <span>3D NEURAL LAYER TOPOLOGY</span>
            <span className="text-accentBlue">ACTIVE: {currentStage.layerLabel}</span>
          </div>
          <div className="h-56 sm:h-64 w-full">
            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center text-xs font-mono text-textMuted">
                  LOADING NEURAL GRAPH...
                </div>
              }
            >
              <NeuralPipeline3D activeStageIndex={activeStageIdx} />
            </Suspense>
          </div>
          <div className="text-[10px] font-mono text-textMuted flex items-center justify-between pt-2 border-t border-white/5">
            <span>INPUT → FEATURES → MODEL → EVAL → OUTPUT</span>
            <span className="text-accentViolet">STAGE {currentStage.step} / 05</span>
          </div>
        </div>

        <motion.div
          key={currentStage.step}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="lg:col-span-6 rounded-3xl luxury-glass border-white/10 p-6 sm:p-7 flex flex-col justify-between space-y-5"
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-accentViolet px-2.5 py-0.5 rounded-full bg-accentViolet/10 border border-accentViolet/25">
                STAGE {currentStage.step} · {currentStage.layerLabel}
              </span>
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-2">
              {currentStage.name}
            </h3>
            <p className="text-sm text-accentSilver leading-relaxed font-sans">
              {currentStage.description}
            </p>
          </div>

          {/* Code Snippet */}
          <div className="p-4 rounded-2xl bg-[#04060D] border border-white/10 font-mono text-xs overflow-x-auto">
            <div className="flex items-center gap-2 text-[10px] text-textMuted mb-2 pb-2 border-b border-white/5">
              <Terminal className="w-3.5 h-3.5 text-accentBlue" />
              <span>pipeline_stage_{currentStage.step}.py</span>
            </div>
            <pre className="text-accentBlue whitespace-pre-wrap leading-relaxed">
              <code>{currentStage.snippet}</code>
            </pre>
          </div>

          <div className="flex flex-wrap gap-2">
            {currentStage.tools.map((tool) => (
              <span
                key={tool}
                className="px-3 py-1 rounded-lg text-[11px] font-mono bg-white/[0.04] text-accentSilver border border-white/10"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Categorized AI/ML Capabilities (No Fake Percentages) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {aiLab.categories.map((cat, idx) => {
          const Icon = categoryIcons[cat.id] || Brain;
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="p-6 rounded-3xl luxury-glass luxury-glass-hover border-white/10"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <div className="p-2 rounded-xl bg-accentViolet/15 border border-accentViolet/25 text-accentViolet">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-base text-white tracking-wide">
                  {cat.title}
                </h3>
              </div>
              <ul className="space-y-2">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-xs font-mono text-accentSilver"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accentBlue shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
