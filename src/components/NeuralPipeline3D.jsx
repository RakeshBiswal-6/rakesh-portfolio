import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import WebGLErrorBoundary from './WebGLErrorBoundary';
import { isWebGLSupported, usePrefersReducedMotion } from '../utils/accessibility';

const LAYER_X = [-3.2, -1.6, 0, 1.6, 3.2];
const LAYER_COUNTS = [3, 4, 5, 4, 2];

function NeuralGraph({ activeStageIndex, reducedMotion }) {
  const groupRef = useRef(null);

  const { nodes, lines } = useMemo(() => {
    const builtNodes = [];
    const builtLines = [];

    LAYER_X.forEach((x, lIdx) => {
      const count = LAYER_COUNTS[lIdx];
      const spacing = 0.95;
      const startY = -((count - 1) * spacing) / 2;
      const layerNodes = [];

      for (let i = 0; i < count; i++) {
        const y = startY + i * spacing;
        const z = Math.sin(lIdx * 1.1 + i * 0.9) * 0.35;
        const node = { pos: [x, y, z], layer: lIdx };
        builtNodes.push(node);
        layerNodes.push(node);
      }

      if (lIdx > 0) {
        const prevLayer = builtNodes.filter((n) => n.layer === lIdx - 1);
        prevLayer.forEach((a) => {
          layerNodes.forEach((b) => {
            builtLines.push({ start: a.pos, end: b.pos, layer: lIdx });
          });
        });
      }
    });

    return { nodes: builtNodes, lines: builtLines };
  }, []);

  const lineGeometries = useMemo(() => {
    return lines.map((l) => {
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(...l.start),
        new THREE.Vector3(...l.end),
      ]);
      return { geo, layer: l.layer };
    });
  }, [lines]);

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y =
      Math.sin(state.clock.getElapsedTime() * 0.35) * 0.18 + state.pointer.x * 0.22;
    groupRef.current.rotation.x = state.pointer.y * 0.12;
  });

  return (
    <group ref={groupRef}>
      {lineGeometries.map((item, idx) => {
        const isActiveEdge =
          item.layer === activeStageIndex || item.layer === activeStageIndex + 1;
        return (
          <line key={idx} geometry={item.geo}>
            <lineBasicMaterial
              color={isActiveEdge ? '#38BDF8' : '#8B5CF6'}
              transparent
              opacity={isActiveEdge ? 0.55 : 0.14}
            />
          </line>
        );
      })}

      {nodes.map((node, idx) => {
        const isActive = node.layer === activeStageIndex;
        return (
          <mesh key={idx} position={node.pos}>
            <sphereGeometry args={[isActive ? 0.18 : 0.12, 16, 16]} />
            <meshStandardMaterial
              color={isActive ? '#38BDF8' : '#8B5CF6'}
              emissive={isActive ? '#38BDF8' : '#4C1D95'}
              emissiveIntensity={isActive ? 1.4 : 0.45}
              metalness={0.5}
              roughness={0.25}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export default function NeuralPipeline3D({ activeStageIndex = 0 }) {
  const reducedMotion = usePrefersReducedMotion();

  if (!isWebGLSupported()) {
    return (
      <div className="w-full h-full flex items-center justify-center text-xs font-mono text-textMuted">
        NEURAL TOPOLOGY · STAGE 0{activeStageIndex + 1}
      </div>
    );
  }

  return (
    <WebGLErrorBoundary
      fallback={
        <div className="w-full h-full flex items-center justify-center text-xs font-mono text-textMuted">
          NEURAL TOPOLOGY · STAGE 0{activeStageIndex + 1}
        </div>
      }
    >
      <div className="w-full h-full" aria-hidden="true">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 6.2], fov: 42 }}
          gl={{ alpha: true, antialias: true }}
        >
          <ambientLight intensity={0.65} />
          <pointLight position={[4, 4, 5]} intensity={1.8} color="#38BDF8" />
          <pointLight position={[-4, -3, 4]} intensity={1.5} color="#A855F7" />
          <NeuralGraph activeStageIndex={activeStageIndex} reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
