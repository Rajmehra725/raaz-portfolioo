// components/Hero3DObject.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface Hero3DProps {
  className?: string;
}

export default function Hero3DObject({ className = "" }: Hero3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);
  const [isInteracting, setIsInteracting] = useState<boolean>(false);

  useEffect(() => {
    // Check WebGL availability
    const checkWebGL = () => {
      try {
        const canvas = document.createElement("canvas");
        return !!(
          window.WebGLRenderingContext &&
          (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
        );
      } catch {
        return false;
      }
    };

    if (!checkWebGL()) {
      const timeout = setTimeout(() => setHasWebGL(false), 0);
      return () => clearTimeout(timeout);
    }

    const container = mountRef.current;
    if (!container) return;

    // Dimensions
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 6;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Group for the 3D Hero Structure
    const heroGroup = new THREE.Group();
    scene.add(heroGroup);

    // 1. Primary Metallic Digital Core (Icosahedron with sub-surfaces)
    const coreGeometry = new THREE.IcosahedronGeometry(1.5, 1);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.95,
      roughness: 0.16,
      wireframe: false,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    heroGroup.add(coreMesh);

    // 2. Wireframe Cybernetic Lattice Overlay
    const wireGeometry = new THREE.IcosahedronGeometry(1.52, 1);
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const wireMesh = new THREE.Mesh(wireGeometry, wireMaterial);
    heroGroup.add(wireMesh);

    // 3. Inner Glowing Energy Node
    const innerGeometry = new THREE.OctahedronGeometry(0.7, 0);
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      emissive: 0x3b82f6,
      emissiveIntensity: 0.9,
      metalness: 0.5,
      roughness: 0.3,
    });
    const innerMesh = new THREE.Mesh(innerGeometry, innerMaterial);
    heroGroup.add(innerMesh);

    // 4. Outer Orbital Ring 1
    const ring1Geometry = new THREE.TorusGeometry(2.1, 0.02, 16, 100);
    const ring1Material = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      metalness: 0.9,
      roughness: 0.2,
      emissive: 0x0284c7,
      emissiveIntensity: 0.3,
    });
    const ring1 = new THREE.Mesh(ring1Geometry, ring1Material);
    ring1.rotation.x = Math.PI / 3;
    heroGroup.add(ring1);

    // 5. Outer Orbital Ring 2
    const ring2Geometry = new THREE.TorusGeometry(2.3, 0.015, 16, 100);
    const ring2Material = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      metalness: 0.9,
      roughness: 0.2,
      emissive: 0x9333ea,
      emissiveIntensity: 0.2,
    });
    const ring2 = new THREE.Mesh(ring2Geometry, ring2Material);
    ring2.rotation.y = Math.PI / 4;
    heroGroup.add(ring2);

    // 6. Floating Particle Field (Digital Data Dust)
    const particleCount = 200;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 8;
      particlePositions[i + 1] = (Math.random() - 0.5) * 8;
      particlePositions[i + 2] = (Math.random() - 0.5) * 8;
    }

    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.04,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const mainKeyLight = new THREE.DirectionalLight(0xffffff, 2.8);
    mainKeyLight.position.set(5, 5, 5);
    scene.add(mainKeyLight);

    const cyanRimLight = new THREE.PointLight(0x06b6d4, 4, 15);
    cyanRimLight.position.set(-4, -2, 2);
    scene.add(cyanRimLight);

    const violetRimLight = new THREE.PointLight(0x8b5cf6, 3.5, 15);
    violetRimLight.position.set(3, -4, -2);
    scene.add(violetRimLight);

    // Interaction & Animation State
    let isDragging = false;
    let previousPointerX = 0;
    let previousPointerY = 0;
    let rotationVelocityX = 0;
    let rotationVelocityY = 0.005; // Base continuous auto-rotation speed
    let mouseParallaxX = 0;
    let mouseParallaxY = 0;
    let isVisible = true;

    // Pointer Event Handlers
    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      setIsInteracting(true);
      previousPointerX = e.clientX;
      previousPointerY = e.clientY;
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const deltaX = e.clientX - previousPointerX;
        const deltaY = e.clientY - previousPointerY;

        rotationVelocityY = deltaX * 0.008;
        rotationVelocityX = deltaY * 0.008;

        heroGroup.rotation.y += rotationVelocityY;
        heroGroup.rotation.x += rotationVelocityX;

        // Clamp vertical tilt to prevent unnatural inversion
        heroGroup.rotation.x = Math.max(
          -Math.PI / 3,
          Math.min(Math.PI / 3, heroGroup.rotation.x)
        );

        previousPointerX = e.clientX;
        previousPointerY = e.clientY;
      } else {
        // Subtle mouse-follow parallax when hovering
        const rect = container.getBoundingClientRect();
        const normX = (e.clientX - rect.left) / rect.width - 0.5;
        const normY = (e.clientY - rect.top) / rect.height - 0.5;
        mouseParallaxX = normX * 0.4;
        mouseParallaxY = normY * 0.4;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      setIsInteracting(false);
      try {
        (e.target as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture was already released
      }
    };

    const domElement = renderer.domElement;
    domElement.style.touchAction = "none";
    domElement.style.cursor = "grab";

    domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    // Handle Resize
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth || 400;
      const newH = container.clientHeight || 400;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener("resize", handleResize);

    // Intersection Observer to pause rendering when offscreen
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    // Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const elapsedTime = clock.getElapsedTime();

      // Continuous 360-degree rotation with inertia damping
      if (!isDragging) {
        rotationVelocityY += (0.004 - rotationVelocityY) * 0.05;
        rotationVelocityX += (0 - rotationVelocityX) * 0.05;
        heroGroup.rotation.y += rotationVelocityY;
        heroGroup.rotation.x += rotationVelocityX;
      }

      // Smooth mouse parallax interpolation
      heroGroup.position.x += (mouseParallaxX - heroGroup.position.x) * 0.05;
      heroGroup.position.y += (-mouseParallaxY - heroGroup.position.y) * 0.05;

      // Independent multi-axis secondary rotations
      ring1.rotation.z = elapsedTime * 0.3;
      ring2.rotation.x = elapsedTime * 0.25;
      innerMesh.rotation.y = -elapsedTime * 0.6;
      innerMesh.rotation.x = elapsedTime * 0.4;

      // Subtle pulse on inner core
      const pulse = 1 + Math.sin(elapsedTime * 2.5) * 0.08;
      innerMesh.scale.set(pulse, pulse, pulse);

      // Slow particle field drift
      particleSystem.rotation.y = elapsedTime * 0.04;
      particleSystem.rotation.x = elapsedTime * 0.02;

      renderer.render(scene, camera);
    };

    animate();

    // Clean up on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      domElement.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      // Dispose resources
      coreGeometry.dispose();
      coreMaterial.dispose();
      wireGeometry.dispose();
      wireMaterial.dispose();
      innerGeometry.dispose();
      innerMaterial.dispose();
      ring1Geometry.dispose();
      ring1Material.dispose();
      ring2Geometry.dispose();
      ring2Material.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      className={`relative flex items-center justify-center select-none ${className}`}
      style={{ touchAction: "none" }}
    >
      {/* Interactive 3D Canvas Container */}
      {hasWebGL ? (
        <div
          ref={mountRef}
          className="w-full h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[480px] flex items-center justify-center cursor-grab active:cursor-grabbing"
          title="Click and drag to rotate 360°"
        />
      ) : (
        /* Fallback for devices without WebGL */
        <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full flex items-center justify-center relative bg-gradient-to-tr from-blue-900/40 via-purple-900/30 to-cyan-500/20 border border-cyan-500/30 shadow-2xl animate-pulse">
          <div className="w-40 h-40 rounded-full border border-cyan-400/50 flex items-center justify-center">
            <span className="text-3xl font-extrabold tracking-widest text-metallic">
              RM
            </span>
          </div>
        </div>
      )}

      {/* Floating 360° Interactive Hint Pill */}
      <div
        className={`absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full text-xs font-mono tracking-wider glass-pill border border-white/10 text-neutral-400 pointer-events-none transition-opacity duration-300 flex items-center gap-2 ${
          isInteracting ? "opacity-30" : "opacity-80"
        }`}
      >
        <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
        <span>Drag 360° to Explore 3D Core</span>
      </div>
    </div>
  );
}
