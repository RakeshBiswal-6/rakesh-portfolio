import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import WebGLErrorBoundary from './WebGLErrorBoundary';
import { isWebGLSupported, usePrefersReducedMotion } from '../utils/accessibility';
import { soundEngine } from '../utils/soundEngine';
import { portfolioData } from '../data/portfolioData';

const WORLD_STATIONS = portfolioData.worldStations;

const SHARD_COORDS = [
  [0, 0.55, -7.2],
  [-7.5, 0.55, 0],
  [7.5, 0.55, 0],
  [0, 0.55, 7.2],
  [0, 0.55, -3.2],
];

function CyberRover({
  keysRef,
  touchDirRef,
  targetPointRef,
  autoPilot,
  onStationProximity,
  onShardCollect,
  collectedShards,
  resetSignal,
  reducedMotion,
}) {
  const roverRef = useRef(null);
  const posRef = useRef(new THREE.Vector3(0, 0, 0));
  const headingRef = useRef(0);
  const autoIndexRef = useRef(0);
  const lastStationRef = useRef(null);

  useEffect(() => {
    posRef.current.set(0, 0, 0);
    headingRef.current = 0;
    if (roverRef.current) {
      roverRef.current.position.set(0, 0, 0);
      roverRef.current.rotation.y = 0;
    }
  }, [resetSignal]);

  useFrame((state, delta) => {
    if (!roverRef.current) return;
    const dt = Math.min(delta, 0.05);

    let moveX = 0;
    let moveZ = 0;

    // Keyboard input
    const keys = keysRef.current;
    if (keys['w'] || keys['arrowup']) moveZ -= 1;
    if (keys['s'] || keys['arrowdown']) moveZ += 1;
    if (keys['a'] || keys['arrowleft']) moveX -= 1;
    if (keys['d'] || keys['arrowright']) moveX += 1;

    // Virtual D-pad input
    moveX += touchDirRef.current.x;
    moveZ += touchDirRef.current.z;

    if (moveX !== 0 || moveZ !== 0) {
      targetPointRef.current = null;
      const len = Math.hypot(moveX, moveZ);
      moveX /= len;
      moveZ /= len;
    } else if (targetPointRef.current) {
      const dx = targetPointRef.current.x - posRef.current.x;
      const dz = targetPointRef.current.z - posRef.current.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.35) {
        moveX = dx / dist;
        moveZ = dz / dist;
      } else {
        targetPointRef.current = null;
      }
    } else if (autoPilot && !reducedMotion) {
      const st = WORLD_STATIONS[autoIndexRef.current];
      const dx = st.pos[0] - posRef.current.x;
      const dz = st.pos[2] - posRef.current.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 1.7) {
        moveX = dx / dist;
        moveZ = dz / dist;
      } else {
        autoIndexRef.current = (autoIndexRef.current + 1) % WORLD_STATIONS.length;
      }
    }

    const speed = 5.6;
    if (moveX !== 0 || moveZ !== 0) {
      posRef.current.x = THREE.MathUtils.clamp(posRef.current.x + moveX * speed * dt, -10.5, 10.5);
      posRef.current.z = THREE.MathUtils.clamp(posRef.current.z + moveZ * speed * dt, -10.5, 10.5);
      const targetAngle = Math.atan2(moveX, moveZ);
      // Shortest angular interpolation
      let diff = targetAngle - headingRef.current;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      headingRef.current += diff * Math.min(dt * 10, 1);
    }

    roverRef.current.position.copy(posRef.current);
    roverRef.current.rotation.y = headingRef.current;

    // Follow camera smoothly
    const desiredCam = new THREE.Vector3(
      posRef.current.x * 0.72,
      6.4,
      posRef.current.z + 9.2
    );
    state.camera.position.lerp(desiredCam, Math.min(dt * 4.5, 1));
    state.camera.lookAt(posRef.current.x, 0.5, posRef.current.z);

    // Check station proximity
    let nearby = null;
    for (const st of WORLD_STATIONS) {
      const d = Math.hypot(posRef.current.x - st.pos[0], posRef.current.z - st.pos[2]);
      if (d < 2.8) {
        nearby = st;
        break;
      }
    }
    if ((nearby && nearby.id) !== lastStationRef.current) {
      lastStationRef.current = nearby ? nearby.id : null;
      onStationProximity(nearby);
    }

    // Check neural shard pickup
    SHARD_COORDS.forEach((coord, idx) => {
      if (!collectedShards.includes(idx)) {
        const d = Math.hypot(posRef.current.x - coord[0], posRef.current.z - coord[2]);
        if (d < 1.35) {
          onShardCollect(idx);
        }
      }
    });
  });

  return (
    <group ref={roverRef}>
      {/* Sleek Cyber-Rover Chassis */}
      <mesh position={[0, 0.34, 0]}>
        <boxGeometry args={[0.9, 0.28, 1.35]} />
        <meshStandardMaterial color="#121629" metalness={0.85} roughness={0.22} />
      </mesh>
      {/* Cockpit Canopy */}
      <mesh position={[0, 0.54, -0.08]}>
        <boxGeometry args={[0.58, 0.22, 0.68]} />
        <meshPhysicalMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.5} metalness={0.4} roughness={0.15} />
      </mesh>
      {/* Thruster Accent */}
      <mesh position={[0, 0.35, -0.7]}>
        <boxGeometry args={[0.5, 0.1, 0.08]} />
        <meshBasicMaterial color="#8B5CF6" />
      </mesh>
      {/* 4 Hover Wheel Pods */}
      {[
        [-0.52, 0.18, 0.45],
        [0.52, 0.18, 0.45],
        [-0.52, 0.18, -0.45],
        [0.52, 0.18, -0.45],
      ].map((p, i) => (
        <mesh key={i} position={p} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.18, 0.18, 0.14, 16]} />
          <meshStandardMaterial color="#1E293B" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}
      <pointLight position={[0, 1.2, 0]} intensity={1.8} distance={5} color="#38BDF8" />
    </group>
  );
}

function ArenaScene({
  keysRef,
  touchDirRef,
  targetPointRef,
  autoPilot,
  activeStation,
  onStationProximity,
  collectedShards,
  onShardCollect,
  resetSignal,
  reducedMotion,
}) {
  const shardGeos = useMemo(() => new THREE.OctahedronGeometry(0.32, 0), []);

  useEffect(() => {
    return () => {
      shardGeos.dispose();
    };
  }, [shardGeos]);

  return (
    <>
      <color attach="background" args={['#04050A']} />
      <fog attach="fog" args={['#04050A', 14, 34]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[8, 14, 8]} intensity={1.6} color="#E2E8F0" />
      <pointLight position={[-8, 6, -8]} intensity={2.2} color="#8B5CF6" />
      <pointLight position={[8, 6, 8]} intensity={2.0} color="#38BDF8" />

      {/* Ground Plane (Clickable to Drive) */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.01, 0]}
        onClick={(e) => {
          e.stopPropagation();
          targetPointRef.current = {
            x: THREE.MathUtils.clamp(e.point.x, -10.5, 10.5),
            z: THREE.MathUtils.clamp(e.point.z, -10.5, 10.5),
          };
        }}
      >
        <planeGeometry args={[28, 28]} />
        <meshStandardMaterial color="#060812" metalness={0.3} roughness={0.85} />
      </mesh>

      <gridHelper args={[24, 24, '#8B5CF6', '#171C2E']} position={[0, 0.01, 0]} />

      {/* 4 Interactive Station Beacons */}
      {WORLD_STATIONS.map((st) => {
        const isHot = activeStation?.id === st.id;
        return (
          <group key={st.id} position={st.pos}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
              <ringGeometry args={[1.35, 1.55, 32]} />
              <meshBasicMaterial color={st.color} transparent opacity={isHot ? 0.95 : 0.45} side={THREE.DoubleSide} />
            </mesh>
            <Float speed={reducedMotion ? 0 : 2.2} floatIntensity={0.45}>
              <mesh position={[0, 1.45, 0]}>
                <icosahedronGeometry args={[0.58, 0]} />
                <meshStandardMaterial
                  color={st.color}
                  emissive={st.color}
                  emissiveIntensity={isHot ? 1.1 : 0.45}
                  wireframe
                />
              </mesh>
            </Float>
          </group>
        );
      })}

      {/* Collectible Neural Shards */}
      {SHARD_COORDS.map((coord, idx) => {
        if (collectedShards.includes(idx)) return null;
        return (
          <Float key={idx} speed={reducedMotion ? 0 : 2.5} floatIntensity={0.35}>
            <mesh position={coord} geometry={shardGeos}>
              <meshStandardMaterial
                color="#22D3EE"
                emissive="#22D3EE"
                emissiveIntensity={0.9}
                metalness={0.7}
                roughness={0.15}
              />
            </mesh>
          </Float>
        );
      })}

      <CyberRover
        keysRef={keysRef}
        touchDirRef={touchDirRef}
        targetPointRef={targetPointRef}
        autoPilot={autoPilot}
        onStationProximity={onStationProximity}
        onShardCollect={onShardCollect}
        collectedShards={collectedShards}
        resetSignal={resetSignal}
        reducedMotion={reducedMotion}
      />

      {!reducedMotion && <Sparkles count={40} scale={22} size={1.8} speed={0.25} color="#8B5CF6" />}
    </>
  );
}

export default function Interactive3DWorld({
  activeStation,
  onStationProximity,
  collectedShards,
  onShardCollect,
  autoPilot,
  resetSignal,
  touchDirRef,
}) {
  const keysRef = useRef({});
  const targetPointRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const down = (e) => {
      const k = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        const activeTag = document.activeElement?.tagName;
        if (activeTag !== 'INPUT' && activeTag !== 'TEXTAREA') {
          if (k.startsWith('arrow')) e.preventDefault();
          keysRef.current[k] = true;
        }
      }
    };
    const up = (e) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  const handleCollect = (idx) => {
    soundEngine.playConfirm();
    onShardCollect(idx);
  };

  if (!isWebGLSupported()) {
    return (
      <div className="w-full h-full flex items-center justify-center p-6 text-center text-xs font-mono text-textMuted">
        WebGL is required for the Interactive 3D Rover World. Use the station cards below to inspect projects.
      </div>
    );
  }

  return (
    <WebGLErrorBoundary
      fallback={
        <div className="w-full h-full flex items-center justify-center text-xs font-mono text-textMuted">
          3D Explorer paused — WebGL context unavailable.
        </div>
      }
    >
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 6.4, 9.2], fov: 46 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <ArenaScene
          keysRef={keysRef}
          touchDirRef={touchDirRef}
          targetPointRef={targetPointRef}
          autoPilot={autoPilot}
          activeStation={activeStation}
          onStationProximity={onStationProximity}
          collectedShards={collectedShards}
          onShardCollect={handleCollect}
          resetSignal={resetSignal}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </WebGLErrorBoundary>
  );
}
