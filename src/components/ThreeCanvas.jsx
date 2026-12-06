import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { isWebGLSupported, usePrefersReducedMotion } from '../utils/accessibility';

/**
 * Helper to dispose all Three.js geometries, materials, and textures in a scene
 */
function disposeSceneResources(root) {
  root.traverse((obj) => {
    if (obj.geometry) {
      obj.geometry.dispose();
    }
    if (obj.material) {
      const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
      materials.forEach((mat) => {
        Object.values(mat).forEach((val) => {
          if (val && typeof val.dispose === 'function' && val.isTexture) {
            val.dispose();
          }
        });
        mat.dispose();
      });
    }
  });
}

export default function ThreeCanvas() {
  const mountRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || !isWebGLSupported()) return;

    const isMobile = window.innerWidth < 768;

    // 1. SCENE & CAMERA
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x04050a, 0.024);

    const camera = new THREE.PerspectiveCamera(
      isMobile ? 55 : 45,
      mount.clientWidth / Math.max(mount.clientHeight, 1),
      0.1,
      1000
    );
    camera.position.set(0, 0, isMobile ? 16 : 14);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: 'high-performance',
    });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    mount.appendChild(renderer.domElement);

    // 2. STUDIO LIGHTING
    scene.add(new THREE.AmbientLight(0xffffff, 0.45));

    const purpleLight = new THREE.DirectionalLight(0x8b5cf6, 2.2);
    purpleLight.position.set(8, 12, 10);
    scene.add(purpleLight);

    const blueLight = new THREE.DirectionalLight(0x38bdf8, 1.8);
    blueLight.position.set(-10, 6, 8);
    scene.add(blueLight);

    const topLight = new THREE.DirectionalLight(0xe2e8f0, 1.2);
    topLight.position.set(0, 20, 10);
    scene.add(topLight);

    // ENVIRONMENT 0: DEVELOPER WORKSTATION & CONTOURS (Y = 0)
    const heroEnv = new THREE.Group();
    heroEnv.position.set(0, -2.0, -2.5);
    scene.add(heroEnv);

    const desk = new THREE.Mesh(
      new THREE.BoxGeometry(11.5, 0.35, 4.5),
      new THREE.MeshStandardMaterial({ color: 0x0c0f18, metalness: 0.85, roughness: 0.3 })
    );
    desk.position.set(0, -0.6, -0.5);
    heroEnv.add(desk);

    const legGeo = new THREE.BoxGeometry(0.3, 4.2, 3.8);
    const legMat = new THREE.MeshStandardMaterial({ color: 0x080a10, metalness: 0.9, roughness: 0.25 });
    const legL = new THREE.Mesh(legGeo, legMat);
    legL.position.set(-5.2, -2.8, -0.5);
    const legR = new THREE.Mesh(legGeo, legMat);
    legR.position.set(5.2, -2.8, -0.5);
    heroEnv.add(legL, legR);

    const monitor = new THREE.Mesh(
      new THREE.BoxGeometry(6.4, 3.4, 0.2),
      new THREE.MeshStandardMaterial({ color: 0x161a26, metalness: 0.9, roughness: 0.2 })
    );
    monitor.position.set(0, 1.8, -1.2);
    heroEnv.add(monitor);

    const standMat = new THREE.MeshStandardMaterial({ color: 0x262b3d, metalness: 0.95, roughness: 0.15 });
    const standStem = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.6, 16), standMat);
    standStem.position.set(0, 0.3, -1.4);
    const standBase = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 1.2), standMat);
    standBase.position.set(0, -0.4, -1.3);
    heroEnv.add(standStem, standBase);

    // Code Screen Texture
    const codeCanvas = document.createElement('canvas');
    codeCanvas.width = 1024;
    codeCanvas.height = 512;
    const ctx = codeCanvas.getContext('2d');
    ctx.fillStyle = '#070912';
    ctx.fillRect(0, 0, 1024, 512);
    ctx.fillStyle = '#101424';
    ctx.fillRect(0, 0, 1024, 44);
    ctx.font = '20px "DM Mono", monospace';
    ctx.fillStyle = '#8B5CF6';
    ctx.fillText('neural_engine.py — Active Workspace', 32, 28);
    [
      { text: '# RAKESH BISWAL — AI/ML & Full-Stack Engineering', color: '#64748B' },
      { text: 'from intelligence import NeuralPipeline, WebGLScene', color: '#A855F7' },
      { text: '', color: '' },
      { text: 'class DigitalExperience:', color: '#38BDF8' },
      { text: '    focus = ["AI/ML", "Full-Stack", "Creative WebGL"]', color: '#E2E8F0' },
      { text: '    location = "Odisha, India"', color: '#22D3EE' },
      { text: '', color: '' },
      { text: '    def deploy(self) -> str:', color: '#38BDF8' },
      { text: '        return "Intelligent Systems Ready"', color: '#34D399' },
    ].forEach((line, idx) => {
      ctx.fillStyle = line.color || '#E2E8F0';
      ctx.fillText(line.text, 34, 92 + idx * 38);
    });

    const codeTexture = new THREE.CanvasTexture(codeCanvas);
    const screenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(6.1, 3.1),
      new THREE.MeshBasicMaterial({ map: codeTexture })
    );
    screenMesh.position.set(0, 1.8, -1.09);
    heroEnv.add(screenMesh);

    // PC Tower & Fans
    const pcCase = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 2.8, 2.6),
      new THREE.MeshStandardMaterial({ color: 0x0a0d15, metalness: 0.85, roughness: 0.25 })
    );
    pcCase.position.set(4.2, 1.0, -0.6);
    heroEnv.add(pcCase);

    const pcFan1 = new THREE.Mesh(
      new THREE.TorusGeometry(0.36, 0.045, 16, 32),
      new THREE.MeshBasicMaterial({ color: 0x8b5cf6 })
    );
    pcFan1.position.set(3.8, 1.5, -0.5);
    pcFan1.rotation.y = Math.PI / 2;
    const pcFan2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.36, 0.045, 16, 32),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    pcFan2.position.set(3.8, 0.5, -0.5);
    pcFan2.rotation.y = Math.PI / 2;
    heroEnv.add(pcFan1, pcFan2);

    // Flowing Violet Contours
    const contourCount = isMobile ? 6 : 10;
    for (let c = 0; c < contourCount; c++) {
      const points = [];
      const yOffset = (c - contourCount / 2) * 0.75;
      for (let p = -16; p <= 16; p += 1) {
        const wave = Math.sin(p * 0.28 + c * 0.35) * 1.7 + Math.cos(p * 0.15) * 1.1;
        points.push(new THREE.Vector3(p, yOffset + wave + 2.5, -4.5 - c * 0.25));
      }
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 48, 0.022, 6, false),
        new THREE.MeshBasicMaterial({
          color: c % 2 === 0 ? 0x8b5cf6 : 0x38bdf8,
          transparent: true,
          opacity: 0.28 - c * 0.018,
        })
      );
      heroEnv.add(tube);
    }

    // ENVIRONMENT 1: ABOUT CORE (Y = -28)
    const aboutEnv = new THREE.Group();
    aboutEnv.position.set(0, -28, -2);
    scene.add(aboutEnv);

    const aboutCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.5, 1),
      new THREE.MeshPhysicalMaterial({
        color: 0x1e1b4b,
        metalness: 0.85,
        roughness: 0.15,
        clearcoat: 1.0,
      })
    );
    const aboutWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.75, 1),
      new THREE.MeshBasicMaterial({ color: 0x8b5cf6, wireframe: true, transparent: true, opacity: 0.32 })
    );
    const orbitRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(4.1, 0.025, 16, 72),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9 })
    );
    orbitRing1.rotation.x = Math.PI / 3;
    const orbitRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(4.7, 0.02, 16, 72),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.8 })
    );
    orbitRing2.rotation.y = Math.PI / 3.5;
    aboutEnv.add(aboutCore, aboutWire, orbitRing1, orbitRing2);

    // ENVIRONMENT 2: AI & SKILLS CONSTELLATION (Y = -56)
    const skillsEnv = new THREE.Group();
    skillsEnv.position.set(0, -56, -2);
    scene.add(skillsEnv);

    const techStar = new THREE.Mesh(
      new THREE.OctahedronGeometry(2.1, 0),
      new THREE.MeshStandardMaterial({ color: 0x0e1424, metalness: 0.9, roughness: 0.15 })
    );
    const techStarWire = new THREE.Mesh(
      new THREE.OctahedronGeometry(2.25, 0),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.45 })
    );
    skillsEnv.add(techStar, techStarWire);

    const skillNodes = [];
    const techGeos = [
      new THREE.IcosahedronGeometry(0.65, 0),
      new THREE.BoxGeometry(0.85, 0.85, 0.85),
      new THREE.TorusGeometry(0.55, 0.16, 12, 28),
      new THREE.TetrahedronGeometry(0.75, 0),
    ];
    for (let s = 0; s < 6; s++) {
      const angle = (s / 6) * Math.PI * 2;
      const mesh = new THREE.Mesh(
        techGeos[s % techGeos.length],
        new THREE.MeshStandardMaterial({ color: 0x1b2035, metalness: 0.85, roughness: 0.25 })
      );
      const wire = new THREE.Mesh(
        techGeos[s % techGeos.length],
        new THREE.MeshBasicMaterial({ color: s % 2 === 0 ? 0xa855f7 : 0x38bdf8, wireframe: true })
      );
      mesh.add(wire);
      mesh.position.set(Math.cos(angle) * 5.2, Math.sin(angle) * 3.0, Math.sin(angle * 2) * 2.0);
      skillsEnv.add(mesh);
      skillNodes.push({ mesh, radius: 5.2, angle });
    }

    // ENVIRONMENT 3: DIGITAL LABORATORY (Y = -84)
    const projectsEnv = new THREE.Group();
    projectsEnv.position.set(0, -84, -2);
    scene.add(projectsEnv);
    const labGrid = new THREE.GridHelper(30, 24, 0x38bdf8, 0x1a2033);
    labGrid.position.y = -4.5;
    projectsEnv.add(labGrid);

    // ENVIRONMENT 4: MONOLITH GALLERY (Y = -112)
    const eduEnv = new THREE.Group();
    eduEnv.position.set(0, -112, -2);
    scene.add(eduEnv);
    for (let m = -3; m <= 3; m += 2) {
      const pillar = new THREE.Mesh(
        new THREE.BoxGeometry(0.75, 11, 0.75),
        new THREE.MeshStandardMaterial({ color: 0x0b0e17, metalness: 0.9, roughness: 0.2 })
      );
      pillar.position.set(m * 3.6, 0, -4);
      const ring = new THREE.Mesh(
        new THREE.BoxGeometry(0.88, 0.1, 0.88),
        new THREE.MeshBasicMaterial({ color: 0x8b5cf6, wireframe: true })
      );
      ring.position.set(m * 3.6, 1.8, -4);
      eduEnv.add(pillar, ring);
    }

    // ENVIRONMENT 5: PORTAL (Y = -140)
    const portalEnv = new THREE.Group();
    portalEnv.position.set(0, -140, -2);
    scene.add(portalEnv);
    const portalArch = new THREE.Mesh(
      new THREE.TorusGeometry(5.0, 0.22, 20, 72),
      new THREE.MeshStandardMaterial({ color: 0x161a28, metalness: 0.9, roughness: 0.15 })
    );
    const portalGlow = new THREE.Mesh(
      new THREE.TorusGeometry(4.75, 0.06, 16, 72),
      new THREE.MeshBasicMaterial({ color: 0x8b5cf6 })
    );
    portalEnv.add(portalArch, portalGlow);

    // SCROLL & POINTER TRACKING
    let scrollProgress = 0;
    let targetScrollProgress = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      targetScrollProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };

    const handleMouseMove = (e) => {
      if (reducedMotion) return;
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 1.1;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 1.1;
    };

    const handleResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / Math.max(mount.clientHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize);
    handleScroll();

    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      scrollProgress += (targetScrollProgress - scrollProgress) * 0.07;
      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      const currentCameraY = -scrollProgress * 140;
      camera.position.y = currentCameraY - mouseY * 0.5;
      camera.position.x = mouseX * 1.2;
      camera.lookAt(0, currentCameraY, -2);

      if (!reducedMotion) {
        pcFan1.rotation.z = elapsed * 3.0;
        pcFan2.rotation.z = -elapsed * 3.0;

        aboutCore.rotation.y = elapsed * 0.18;
        aboutCore.rotation.x = Math.sin(elapsed * 0.3) * 0.12;
        aboutWire.rotation.y = -elapsed * 0.14;
        orbitRing1.rotation.z = elapsed * 0.16;
        orbitRing2.rotation.z = -elapsed * 0.12;

        techStar.rotation.y = elapsed * 0.25;
        techStarWire.rotation.y = -elapsed * 0.18;
        skillNodes.forEach((node, i) => {
          const curAngle = node.angle + elapsed * 0.22 * (i % 2 === 0 ? 1 : -1);
          node.mesh.position.x = Math.cos(curAngle) * node.radius;
          node.mesh.position.z = Math.sin(curAngle) * (node.radius * 0.55);
          node.mesh.rotation.y = elapsed * 0.45;
          node.mesh.rotation.x = elapsed * 0.25;
        });

        portalGlow.rotation.z = elapsed * 0.35;
        portalArch.rotation.z = -elapsed * 0.08;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (mount && renderer.domElement && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      disposeSceneResources(scene);
      renderer.dispose();
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden"
    >
      <div ref={mountRef} className="w-full h-full opacity-65" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#04050A]/55 via-[#04050A]/25 to-[#04050A]/90 pointer-events-none" />
    </div>
  );
}
