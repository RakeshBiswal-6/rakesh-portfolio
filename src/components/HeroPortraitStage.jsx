import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import WebGLErrorBoundary from './WebGLErrorBoundary';
import { isWebGLSupported, usePrefersReducedMotion } from '../utils/accessibility';

gsap.registerPlugin(ScrollTrigger);

function PortraitBackdropScene({ pointerRef, reducedMotion, isMobile }) {
  const rigRef = useRef(null);
  const ringOuterRef = useRef(null);
  const ringInnerRef = useRef(null);
  const glassLeftRef = useRef(null);
  const glassRightRef = useRef(null);
  const poly1Ref = useRef(null);
  const poly2Ref = useRef(null);
  const blueLightRef = useRef(null);
  const violetLightRef = useRef(null);

  const particlePositions = useMemo(() => {
    const count = isMobile ? 110 : 280;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = i * 2.39996;
      const radius = 1.6 + ((i % 13) / 13) * 2.4;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = ((i / count) - 0.5) * 4.8;
      arr[i * 3 + 2] = Math.sin(angle) * radius * 0.65 - 0.8;
    }
    return arr;
  }, [isMobile]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    if (rigRef.current) {
      rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, px * 0.28, 0.05);
      rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, -py * 0.16, 0.05);
    }
    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.z += delta * 0.16;
    }
    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.z -= delta * 0.22;
    }
    if (poly1Ref.current) {
      poly1Ref.current.rotation.y += delta * 0.4;
      poly1Ref.current.rotation.x += delta * 0.25;
    }
    if (poly2Ref.current) {
      poly2Ref.current.rotation.y -= delta * 0.35;
      poly2Ref.current.rotation.z += delta * 0.2;
    }
    if (blueLightRef.current) {
      blueLightRef.current.position.x = 3.2 + Math.sin(t * 0.9) * 0.6 + px * 1.2;
    }
    if (violetLightRef.current) {
      violetLightRef.current.position.x = -3.2 + Math.cos(t * 0.8) * 0.6 + px * 1.2;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight ref={violetLightRef} position={[-3.2, 1.4, 2.5]} intensity={3.2} color="#8B5CF6" />
      <pointLight ref={blueLightRef} position={[3.2, 0.8, 2.5]} intensity={3.0} color="#38BDF8" />
      <directionalLight position={[0, 4, 3]} intensity={1.1} color="#E2E8F0" />

      <group ref={rigRef}>
        {/* Metallic & Glowing Orbital Halo Behind Portrait */}
        <mesh ref={ringOuterRef} position={[0, 0.15, -1.2]} rotation={[0.18, -0.1, 0]}>
          <torusGeometry args={[2.15, 0.018, 16, 96]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={0.65}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        <mesh ref={ringInnerRef} position={[0, 0.15, -0.9]} rotation={[-0.25, 0.2, 0]}>
          <torusGeometry args={[1.72, 0.012, 16, 96]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#8B5CF6"
            emissiveIntensity={0.8}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>

        {/* Floating Translucent Glass Panels */}
        <Float speed={reducedMotion ? 0 : 1.4} floatIntensity={0.35} rotationIntensity={0.12}>
          <mesh ref={glassLeftRef} position={[-2.05, 0.75, -0.55]} rotation={[0.08, 0.35, -0.08]}>
            <boxGeometry args={[0.95, 1.35, 0.04]} />
            <meshPhysicalMaterial
              color="#1E1B4B"
              transparent
              opacity={0.38}
              roughness={0.12}
              metalness={0.2}
              clearcoat={1}
            />
          </mesh>
        </Float>

        <Float speed={reducedMotion ? 0 : 1.6} floatIntensity={0.4} rotationIntensity={0.15}>
          <mesh ref={glassRightRef} position={[2.05, -0.45, -0.45]} rotation={[-0.06, -0.35, 0.06]}>
            <boxGeometry args={[1.05, 0.85, 0.04]} />
            <meshPhysicalMaterial
              color="#0C4A6E"
              transparent
              opacity={0.35}
              roughness={0.12}
              metalness={0.25}
              clearcoat={1}
            />
          </mesh>
        </Float>

        {/* Floating Abstract Geometric Polyhedra */}
        <Float speed={reducedMotion ? 0 : 1.8} floatIntensity={0.5}>
          <mesh ref={poly1Ref} position={[-1.95, -1.15, 0.25]}>
            <octahedronGeometry args={[0.26, 0]} />
            <meshStandardMaterial color="#8B5CF6" wireframe />
          </mesh>
        </Float>

        <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={0.45}>
          <mesh ref={poly2Ref} position={[1.9, 1.35, 0.1]}>
            <icosahedronGeometry args={[0.24, 0]} />
            <meshStandardMaterial color="#38BDF8" wireframe />
          </mesh>
        </Float>

        {/* Digital Particle Field */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={particlePositions.length / 3}
              array={particlePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.042}
            color="#38BDF8"
            transparent
            opacity={0.7}
            sizeAttenuation
          />
        </points>

        {!reducedMotion && (
          <Sparkles
            count={isMobile ? 18 : 42}
            scale={5.5}
            size={1.6}
            speed={0.3}
            color="#A855F7"
            opacity={0.55}
          />
        )}
      </group>
    </>
  );
}

export default function HeroPortraitStage({
  cutoutSrc,
  fallbackSrc,
  name = 'Rakesh Biswal',
  introReady = true,
}) {
  const stageRef = useRef(null);
  const portraitLayerRef = useRef(null);
  const hudLayerRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [imgSrc, setImgSrc] = useState(cutoutSrc);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  // GSAP ScrollTrigger depth shift as user scrolls from Hero into About
  useEffect(() => {
    if (reducedMotion || !stageRef.current) return;

    const ctx = gsap.context(() => {
      if (portraitLayerRef.current) {
        gsap.to(portraitLayerRef.current, {
          y: 36,
          scale: 0.96,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (hudLayerRef.current) {
        gsap.to(hudLayerRef.current, {
          y: -26,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, stageRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handlePointerMove = (e) => {
    if (reducedMotion || !stageRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerRef.current = { x: nx, y: ny };
    setParallax({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
    setParallax({ x: 0, y: 0 });
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative w-full h-[430px] sm:h-[520px] lg:h-[590px] rounded-[2rem] overflow-hidden border border-white/10 bg-gradient-to-b from-[#0A0D1B] via-[#060812] to-[#04050A] shadow-luxury hud-frame select-none"
    >
      {/* Layer 1: Architectural Grid & Atmospheric Rim Glows */}
      <div
        aria-hidden="true"
        className="absolute inset-0 contour-bg opacity-60 pointer-events-none"
      />
      <div
        aria-hidden="true"
        style={{
          transform: reducedMotion
            ? undefined
            : `translate3d(${parallax.x * -14}px, ${parallax.y * -10}px, 0)`,
          transition: 'transform 0.35s ease-out',
        }}
        className="absolute -left-16 top-16 w-72 h-72 rounded-full bg-accentViolet/25 blur-[95px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        style={{
          transform: reducedMotion
            ? undefined
            : `translate3d(${parallax.x * 16}px, ${parallax.y * 10}px, 0)`,
          transition: 'transform 0.35s ease-out',
        }}
        className="absolute -right-16 bottom-12 w-72 h-72 rounded-full bg-accentBlue/25 blur-[95px] pointer-events-none"
      />

      {/* Layer 2: Interactive 3D WebGL Depth Environment Behind Portrait */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {isWebGLSupported() ? (
          <WebGLErrorBoundary fallback={null}>
            <Canvas
              dpr={isMobile ? [1, 1.35] : [1, 1.8]}
              camera={{ position: [0, 0, isMobile ? 5.8 : 4.9], fov: 42 }}
              gl={{ alpha: true, antialias: !isMobile, powerPreference: 'high-performance' }}
            >
              <PortraitBackdropScene
                pointerRef={pointerRef}
                reducedMotion={reducedMotion}
                isMobile={isMobile}
              />
            </Canvas>
          </WebGLErrorBoundary>
        ) : null}
      </div>

      {/* Layer 3: Foreground Real Portrait Cutout with Cinematic Mask Reveal & Rim Lighting */}
      <div
        ref={portraitLayerRef}
        className="absolute inset-x-0 bottom-0 top-4 z-20 flex items-end justify-center pointer-events-none"
      >
        <motion.div
          initial={
            reducedMotion
              ? { opacity: 1 }
              : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4, scale: 1.04 }
          }
          animate={
            introReady
              ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: 1 }
              : undefined
          }
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          style={
            reducedMotion
              ? undefined
              : {
                  transform: `perspective(1100px) translate3d(${parallax.x * 10}px, ${
                    parallax.y * 6
                  }px, 0) rotateY(${parallax.x * 3.5}deg) rotateX(${-parallax.y * 2.5}deg)`,
                  transition: 'transform 0.22s ease-out',
                }
          }
          className="relative h-full w-full flex items-end justify-center"
        >
          {/* Soft Backlight Halo directly behind shoulders */}
          <div
            aria-hidden="true"
            className="absolute bottom-8 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-accentViolet/25 via-accentBlue/15 to-transparent blur-2xl"
          />

          <img
            src={imgSrc}
            alt={`${name} — Software Developer and AI/ML Engineer`}
            onError={() => {
              if (fallbackSrc && imgSrc !== fallbackSrc) setImgSrc(fallbackSrc);
            }}
            loading="eager"
            decoding="async"
            className="relative z-10 h-[96%] w-auto max-w-full object-contain object-bottom drop-shadow-[0_22px_38px_rgba(0,0,0,0.85)]"
            style={{
              filter:
                'contrast(1.03) saturate(1.02) drop-shadow(-8px 0 18px rgba(139,92,246,0.28)) drop-shadow(8px 0 18px rgba(56,189,248,0.24))',
            }}
          />

          {/* Subtle Bottom Ground Shadow Blend */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#04050A] via-[#04050A]/65 to-transparent z-20"
          />
        </motion.div>
      </div>

      {/* Layer 4: Floating Holographic HUD Overlays (Never covering face) */}
      <div
        ref={hudLayerRef}
        aria-hidden="true"
        className="absolute inset-0 z-30 pointer-events-none p-4 sm:p-5 flex flex-col justify-between"
      >
        <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
          <span className="px-2.5 py-1 rounded-full bg-[#04050A]/80 border border-white/10 text-accentSilver backdrop-blur-md flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>ID // RB-01</span>
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#04050A]/80 border border-accentBlue/30 text-accentBlue backdrop-blur-md">
            AI · ML · FULL-STACK
          </span>
        </div>

        <div className="flex items-end justify-between gap-2">
          <div className="px-3 py-2 rounded-2xl bg-[#04050A]/85 border border-white/10 backdrop-blur-md">
            <div className="text-[9px] font-mono text-accentViolet tracking-widest uppercase">
              CENTRAL SUBJECT
            </div>
            <div className="text-xs font-display font-bold text-white tracking-wide">
              RAKESH BISWAL
            </div>
          </div>

          <div className="hidden sm:block px-3 py-2 rounded-2xl bg-[#04050A]/85 border border-white/10 backdrop-blur-md text-right">
            <div className="text-[9px] font-mono text-textMuted tracking-widest uppercase">
              BASE LOCATION
            </div>
            <div className="text-[11px] font-mono text-accentBlue">
              ODISHA, INDIA
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
