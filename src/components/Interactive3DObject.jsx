import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { isWebGLSupported, usePrefersReducedMotion } from '../utils/accessibility';

export default function Interactive3DObject({
  shape = 'icosahedron',
  color = 0x38bdf8,
  size = 1.2,
}) {
  const mountRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || !isWebGLSupported()) return;

    const width = mount.clientWidth || 220;
    const height = mount.clientHeight || 220;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 3.7;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const dirLight1 = new THREE.DirectionalLight(color, 2.4);
    dirLight1.position.set(5, 5, 4);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xe2e8f0, 1.4);
    dirLight2.position.set(-5, -5, 2);
    scene.add(dirLight2);

    let geometry;
    switch (shape) {
      case 'octahedron':
        geometry = new THREE.OctahedronGeometry(size, 0);
        break;
      case 'torus':
        geometry = new THREE.TorusGeometry(size * 0.72, 0.26, 16, 60);
        break;
      case 'box':
        geometry = new THREE.BoxGeometry(size * 1.1, size * 1.1, size * 1.1);
        break;
      case 'icosahedron':
      default:
        geometry = new THREE.IcosahedronGeometry(size, 0);
        break;
    }

    const material = new THREE.MeshStandardMaterial({
      color: 0x161a29,
      metalness: 0.85,
      roughness: 0.2,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const wireMat = new THREE.MeshBasicMaterial({
      color,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    });
    const wireMesh = new THREE.Mesh(geometry, wireMat);
    wireMesh.scale.setScalar(1.03);
    scene.add(wireMesh);

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMove = (e) => {
      if (reducedMotion) return;
      const rect = mount.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2.2;
      targetY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2.2;
    };

    mount.addEventListener('mousemove', handleMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(mount);

    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (!reducedMotion) {
        mesh.rotation.y = elapsed * 0.65 + currentX;
        mesh.rotation.x = elapsed * 0.4 + currentY;
      } else {
        mesh.rotation.y = 0.6;
        mesh.rotation.x = 0.4;
      }
      wireMesh.rotation.copy(mesh.rotation);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      resizeObserver.disconnect();
      mount.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(animationFrameId);
      if (mount && renderer.domElement && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      wireMat.dispose();
      renderer.dispose();
    };
  }, [shape, color, size, reducedMotion]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="w-full h-full flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
    />
  );
}
