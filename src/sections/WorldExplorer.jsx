import React, { useState, useRef, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import {
  Gamepad2,
  Play,
  Square,
  RotateCcw,
  Navigation,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from '../components/ProjectModal';

const WORLD_STATIONS = portfolioData.worldStations;
const Interactive3DWorld = lazy(() => import('../components/Interactive3DWorld'));

export default function WorldExplorer() {
  const [launched, setLaunched] = useState(false);
  const [autoPilot, setAutoPilot] = useState(true);
  const [activeStation, setActiveStation] = useState(null);
  const [collectedShards, setCollectedShards] = useState([]);
  const [resetSignal, setResetSignal] = useState(0);
  const [modalProject, setModalProject] = useState(null);
  const touchDirRef = useRef({ x: 0, z: 0 });

  const handleShardCollect = (idx) => {
    setCollectedShards((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  const handleReset = () => {
    setCollectedShards([]);
    setActiveStation(null);
    setResetSignal((s) => s + 1);
  };

  const setTouchMove = (x, z) => {
    touchDirRef.current = { x, z };
  };

  const openLinkedProject = (stationId) => {
    const found = portfolioData.projects.find((p) => p.id === stationId);
    if (found) setModalProject(found);
  };

  return (
    <section id="world" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-12">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-mono uppercase tracking-[0.25em] text-accentBlue mb-2 flex items-center gap-2"
        >
          <Gamepad2 className="w-3.5 h-3.5" />
          <span>INTERACTIVE 3D PLAYGROUND</span>
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-luxury-silver"
        >
          EXPLORE THE 3D WORLD
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14 }}
          className="text-textMuted text-sm max-w-2xl mt-3 font-sans"
        >
          Pilot the autonomous Cyber-Rover across the 3D arena using WASD / Arrow Keys, click-to-drive, or touch controls to discover project stations and collect neural shards.
        </motion.p>
      </div>

      {/* Main Explorer Stage */}
      <div className="relative rounded-3xl luxury-glass border-white/15 overflow-hidden hud-frame shadow-luxury">
        {/* Top Control HUD Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10 bg-[#060812]/90">
          <div className="flex items-center gap-3 text-[11px] font-mono">
            <span className="inline-flex items-center gap-1.5 text-accentSilver">
              <span className={`w-2 h-2 rounded-full ${launched ? 'bg-emerald-400 animate-pulse' : 'bg-accentViolet'}`} />
              <span>{launched ? 'ROVER ACTIVE' : 'STANDBY'}</span>
            </span>
            <span className="text-white/20">|</span>
            <span className="text-accentBlue">
              NEURAL SHARDS: {collectedShards.length} / 5
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {launched && (
              <>
                <button
                  type="button"
                  onClick={() => setAutoPilot((prev) => !prev)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-mono border transition-all flex items-center gap-1.5 ${
                    autoPilot
                      ? 'bg-accentViolet/20 border-accentViolet/50 text-white'
                      : 'border-white/15 text-textMuted hover:text-white'
                  }`}
                >
                  <Navigation className="w-3 h-3 text-accentBlue" />
                  <span>{autoPilot ? 'AUTO-PILOT: ON' : 'AUTO-PILOT: OFF'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-3 py-1.5 rounded-full text-[11px] font-mono border border-white/15 text-textMuted hover:text-white transition-all flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>RESET</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setLaunched((prev) => !prev)}
              className={`px-4 py-1.5 rounded-full text-[11px] font-mono font-semibold transition-all flex items-center gap-1.5 ${
                launched
                  ? 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
                  : 'bg-white text-darkBg hover:bg-accentSilver'
              }`}
            >
              {launched ? (
                <>
                  <Square className="w-3 h-3" />
                  <span>PAUSE 3D WORLD</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 text-accentViolet" />
                  <span>LAUNCH 3D EXPLORER</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 3D Canvas / Launch Cover */}
        <div className="relative h-[420px] sm:h-[490px] w-full bg-[#04050A]">
          {launched ? (
            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center text-xs font-mono text-textMuted">
                  INITIALIZING 3D ARENA...
                </div>
              }
            >
              <Interactive3DWorld
                activeStation={activeStation}
                onStationProximity={setActiveStation}
                collectedShards={collectedShards}
                onShardCollect={handleShardCollect}
                autoPilot={autoPilot}
                resetSignal={resetSignal}
                touchDirRef={touchDirRef}
              />
            </Suspense>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center contour-bg">
              <div className="w-16 h-16 rounded-2xl bg-accentViolet/15 border border-accentViolet/35 flex items-center justify-center mb-5 shadow-purple-glow">
                <Gamepad2 className="w-8 h-8 text-accentBlue" />
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-2">
                Interactive 3D Rover Arena
              </h3>
              <p className="text-xs sm:text-sm text-textMuted max-w-md mb-6 leading-relaxed">
                Drive around 4 interactive project beacons using keyboard controls (<code className="text-accentSilver">WASD</code> / <code className="text-accentSilver">Arrows</code>), click-to-navigate, or mobile touch controls.
              </p>
              <button
                type="button"
                onClick={() => setLaunched(true)}
                className="px-6 py-3 rounded-full text-xs font-mono font-semibold text-darkBg bg-white hover:bg-accentSilver transition-all flex items-center gap-2 shadow-luxury"
              >
                <Play className="w-4 h-4 text-accentViolet" />
                <span>ENTER 3D EXPLORER MODE</span>
              </button>
            </div>
          )}

          {/* Active Station Discovery Overlay */}
          {launched && activeStation && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm z-20 p-4 rounded-2xl luxury-glass border-accentBlue/40 shadow-luxury"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[10px] font-mono text-accentBlue uppercase tracking-widest">
                  STATION DETECTED
                </span>
                <span className="text-[10px] font-mono text-accentViolet">
                  {activeStation.category}
                </span>
              </div>
              <h4 className="font-display font-bold text-base text-white mb-1">
                {activeStation.title}
              </h4>
              <p className="text-xs text-textMuted mb-3 leading-relaxed">
                {activeStation.summary}
              </p>
              <button
                type="button"
                onClick={() => openLinkedProject(activeStation.id)}
                className="px-3.5 py-1.5 rounded-full text-[11px] font-mono font-semibold bg-white text-darkBg hover:bg-accentSilver transition-colors inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-3 h-3 text-accentViolet" />
                <span>INSPECT PROJECT</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </motion.div>
          )}

          {/* Mobile / Touch Virtual D-Pad */}
          {launched && (
            <div className="absolute bottom-4 right-4 z-20 grid grid-cols-3 gap-1.5 w-28 h-28 select-none">
              <div />
              <button
                type="button"
                aria-label="Drive Forward"
                onPointerDown={() => setTouchMove(0, -1)}
                onPointerUp={() => setTouchMove(0, 0)}
                onPointerLeave={() => setTouchMove(0, 0)}
                className="rounded-xl bg-[#070913]/85 border border-white/15 active:border-accentBlue flex items-center justify-center text-white"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <div />
              <button
                type="button"
                aria-label="Drive Left"
                onPointerDown={() => setTouchMove(-1, 0)}
                onPointerUp={() => setTouchMove(0, 0)}
                onPointerLeave={() => setTouchMove(0, 0)}
                className="rounded-xl bg-[#070913]/85 border border-white/15 active:border-accentBlue flex items-center justify-center text-white"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[9px] font-mono text-textMuted">
                3D
              </div>
              <button
                type="button"
                aria-label="Drive Right"
                onPointerDown={() => setTouchMove(1, 0)}
                onPointerUp={() => setTouchMove(0, 0)}
                onPointerLeave={() => setTouchMove(0, 0)}
                className="rounded-xl bg-[#070913]/85 border border-white/15 active:border-accentBlue flex items-center justify-center text-white"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <div />
              <button
                type="button"
                aria-label="Drive Backward"
                onPointerDown={() => setTouchMove(0, 1)}
                onPointerUp={() => setTouchMove(0, 0)}
                onPointerLeave={() => setTouchMove(0, 0)}
                className="rounded-xl bg-[#070913]/85 border border-white/15 active:border-accentBlue flex items-center justify-center text-white"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
              <div />
            </div>
          )}
        </div>

        {/* Station Quick Index Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-white/10 bg-[#05070E]">
          {WORLD_STATIONS.map((st, i) => (
            <button
              key={st.id}
              type="button"
              onClick={() => openLinkedProject(st.id)}
              className={`p-3.5 text-left hover:bg-white/[0.03] transition-colors border-white/5 ${
                i < 3 ? 'lg:border-r' : ''
              } ${i < 2 ? 'border-b lg:border-b-0' : ''}`}
            >
              <div className="text-[10px] font-mono text-accentBlue">STATION 0{i + 1}</div>
              <div className="text-xs font-display font-bold text-white truncate mt-0.5">
                {st.title}
              </div>
            </button>
          ))}
        </div>
      </div>

      <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
    </section>
  );
}
