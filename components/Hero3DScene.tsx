// components/Hero3DScene.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface Hero3DSceneProps {
  className?: string;
}

export default function Hero3DScene({ className = "" }: Hero3DSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);

  useEffect(() => {
    // 1. WebGL Support Verification
    try {
      const canvas = document.createElement("canvas");
      const supported = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
      );
      if (!supported) {
        const timeout = setTimeout(() => setHasWebGL(false), 0);
        return () => clearTimeout(timeout);
      }
    } catch {
      const timeout = setTimeout(() => setHasWebGL(false), 0);
      return () => clearTimeout(timeout);
    }

    const container = containerRef.current;
    if (!container) return;

    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Dimensions
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // 2. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070d, 0.04);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 10;
    camera.position.y = 0;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // 3. Dynamic Lighting Setup (Electric Blue & Atmospheric Accents)
    const ambientLight = new THREE.AmbientLight(0x090f1d, 1.8);
    scene.add(ambientLight);

    const blueLight = new THREE.PointLight(0x1677ff, 3.5, 30);
    blueLight.position.set(4, 3, 5);
    scene.add(blueLight);

    const cyanLight = new THREE.PointLight(0x39a9ff, 2.5, 30);
    cyanLight.position.set(-5, -3, 4);
    scene.add(cyanLight);

    const topRimLight = new THREE.DirectionalLight(0xf5f7ff, 0.8);
    topRimLight.position.set(0, 8, 2);
    scene.add(topRimLight);

    // 4. Hero Visual Identity: Multi-Layered Custom Geometric Structure
    const centralGroup = new THREE.Group();
    scene.add(centralGroup);

    // A. Interlocking Cybernetic Torus Knot
    const knotGeometry = new THREE.TorusKnotGeometry(2.1, 0.38, 128, 24, 2, 3);
    const knotMaterial = new THREE.MeshStandardMaterial({
      color: 0x090f1d,
      emissive: 0x1677ff,
      emissiveIntensity: 0.35,
      metalness: 0.92,
      roughness: 0.22,
      wireframe: false,
    });
    const knotMesh = new THREE.Mesh(knotGeometry, knotMaterial);
    centralGroup.add(knotMesh);

    // B. Wireframe Energy Lattice Contour
    const wireKnotMaterial = new THREE.MeshBasicMaterial({
      color: 0x39a9ff,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const wireKnotMesh = new THREE.Mesh(knotGeometry, wireKnotMaterial);
    wireKnotMesh.scale.set(1.015, 1.015, 1.015);
    centralGroup.add(wireKnotMesh);

    // C. Outer Orbital Quantum Ring
    const ringGeometry = new THREE.TorusGeometry(3.6, 0.025, 16, 120);
    const ringMaterial = new THREE.MeshStandardMaterial({
      color: 0x39a9ff,
      emissive: 0x1677ff,
      emissiveIntensity: 0.8,
      metalness: 0.9,
      roughness: 0.1,
    });
    const ringMesh1 = new THREE.Mesh(ringGeometry, ringMaterial);
    ringMesh1.rotation.x = Math.PI / 3.2;
    ringMesh1.rotation.y = Math.PI / 6;
    centralGroup.add(ringMesh1);

    const ringMesh2 = new THREE.Mesh(ringGeometry, ringMaterial);
    ringMesh2.scale.set(1.2, 1.2, 1.2);
    ringMesh2.rotation.x = -Math.PI / 2.8;
    ringMesh2.rotation.y = Math.PI / 4;
    centralGroup.add(ringMesh2);

    // D. Floating Abstract Crystalline Nodes (Floating around the structure)
    const floatingGroup = new THREE.Group();
    scene.add(floatingGroup);

    const shardGeometry = new THREE.OctahedronGeometry(0.35, 0);
    const shardMaterial = new THREE.MeshStandardMaterial({
      color: 0x1677ff,
      emissive: 0x39a9ff,
      emissiveIntensity: 0.5,
      metalness: 0.95,
      roughness: 0.15,
    });

    const shards: THREE.Mesh[] = [];
    const shardCount = 14;
    for (let i = 0; i < shardCount; i++) {
      const shard = new THREE.Mesh(shardGeometry, shardMaterial);
      const angle = (i / shardCount) * Math.PI * 2;
      const radius = 4.2 + (i % 3) * 0.9;
      shard.position.set(
        Math.cos(angle) * radius,
        (Math.sin(angle * 2) * 1.8),
        Math.sin(angle) * radius * 0.6 + (Math.random() - 0.5) * 2
      );
      shard.scale.setScalar(0.6 + (i % 4) * 0.25);
      floatingGroup.add(shard);
      shards.push(shard);
    }

    // 5. Interactive Particle Starfield (Blue & Cyan Glow Stream)
    const isMobile = width < 768;
    const particleCount = isMobile ? 800 : 1600;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const color1 = new THREE.Color(0x1677ff);
    const color2 = new THREE.Color(0x39a9ff);
    const color3 = new THREE.Color(0xf5f7ff);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      particlePositions[i3] = (Math.random() - 0.5) * 32;
      particlePositions[i3 + 1] = (Math.random() - 0.5) * 26;
      particlePositions[i3 + 2] = (Math.random() - 0.5) * 24;

      const mixedColor = i % 3 === 0 ? color1 : i % 3 === 1 ? color2 : color3;
      particleColors[i3] = mixedColor.r;
      particleColors[i3 + 1] = mixedColor.g;
      particleColors[i3 + 2] = mixedColor.b;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(particleColors, 3));

    // Custom circle particle texture
    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      gradient.addColorStop(0, "rgba(255,255,255,1)");
      gradient.addColorStop(0.3, "rgba(57,169,255,0.8)");
      gradient.addColorStop(0.7, "rgba(22,119,255,0.3)");
      gradient.addColorStop(1, "rgba(5,7,13,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 32, 32);
    }
    const particleTexture = new THREE.CanvasTexture(canvas);

    const particleMaterial = new THREE.PointsMaterial({
      size: isMobile ? 0.22 : 0.28,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 6. Mouse & Touch Parallax State
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.targetX = x * 0.8;
      mouse.targetY = y * 0.8;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const rect = container.getBoundingClientRect();
        const x = ((touch.clientX - rect.left) / rect.width) * 2 - 1;
        const y = -(((touch.clientY - rect.top) / rect.height) * 2 - 1);
        mouse.targetX = x * 0.5;
        mouse.targetY = y * 0.5;
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    // Handle Resize
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    // 7. Animation Loop with Clock & Inertial Damping
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerping
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      if (!prefersReducedMotion) {
        // Central geometry rotations
        centralGroup.rotation.x = elapsedTime * 0.18 + mouse.y * 0.4;
        centralGroup.rotation.y = elapsedTime * 0.28 + mouse.x * 0.5;
        centralGroup.rotation.z = Math.sin(elapsedTime * 0.25) * 0.15;

        // Orbital rings counter-rotation
        ringMesh1.rotation.z = elapsedTime * 0.2;
        ringMesh2.rotation.z = -elapsedTime * 0.25;

        // Animate floating shards
        shards.forEach((shard, idx) => {
          shard.rotation.x += 0.015;
          shard.rotation.y += 0.02;
          shard.position.y += Math.sin(elapsedTime * 1.5 + idx) * 0.003;
        });

        // Slow particle field swirl
        particles.rotation.y = elapsedTime * 0.035 + mouse.x * 0.1;
        particles.rotation.x = Math.sin(elapsedTime * 0.04) * 0.08 + mouse.y * 0.1;

        // Dynamic light movements
        blueLight.position.x = Math.sin(elapsedTime * 0.8) * 5;
        blueLight.position.y = Math.cos(elapsedTime * 0.6) * 4;
        cyanLight.position.x = -Math.sin(elapsedTime * 0.7) * 5;
        cyanLight.position.y = -Math.cos(elapsedTime * 0.8) * 4;

        // Camera gentle drift
        camera.position.x = mouse.x * 1.2;
        camera.position.y = mouse.y * 0.8;
        camera.lookAt(0, 0, 0);
      } else {
        // Calm static positioning for reduced motion
        camera.position.x = 0;
        camera.position.y = 0;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("resize", handleResize);

      knotGeometry.dispose();
      knotMaterial.dispose();
      wireKnotMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      shardGeometry.dispose();
      shardMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      particleTexture.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!hasWebGL) {
    return (
      <div className={`relative flex items-center justify-center overflow-hidden ${className}`}>
        {/* Fallback CSS Ambient Visual */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#1677FF]/20 via-[#090F1D] to-[#39A9FF]/20 blur-3xl" />
        <div className="w-64 h-64 rounded-full border border-[#1677FF]/30 animate-pulse" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
}
