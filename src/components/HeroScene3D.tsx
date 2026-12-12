import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../hooks/useReducedMotion';
import heroImg from '../assets/hero.png';

interface HeroScene3DProps {
  mouseParallaxX: number;
  mouseParallaxY: number;
}

export const HeroScene3D: React.FC<HeroScene3DProps> = ({ mouseParallaxX, mouseParallaxY }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  // Determine WebGL availability synchronously on mount
  const [webglSupported] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const testCanvas = document.createElement('canvas');
      return !!(testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl'));
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!webglSupported) return;

    const container = containerRef.current;
    if (!container) return;

    // 2. Setup Three.js Scene, Camera, and Renderer
    const scene = new THREE.Scene();

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    // 3. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 3, 20);
    cyanLight.position.set(4, 3, 4);
    scene.add(cyanLight);

    const indigoLight = new THREE.PointLight(0x6366f1, 2.5, 20);
    indigoLight.position.set(-4, -3, 3);
    scene.add(indigoLight);

    // 4. Construct Multi-Layer Holographic AI Architecture Crystal
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Layer A: Outer Geometric Wireframe Polyhedron
    const outerGeo = new THREE.IcosahedronGeometry(2.2, 1);
    const wireframeGeo = new THREE.WireframeGeometry(outerGeo);
    const wireframeMat = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.35,
    });
    const wireframeMesh = new THREE.LineSegments(wireframeGeo, wireframeMat);
    rootGroup.add(wireframeMesh);

    // Layer B: Semi-transparent Inner Crystalline Facets
    const facetGeo = new THREE.IcosahedronGeometry(1.85, 0);
    const facetMat = new THREE.MeshPhysicalMaterial({
      color: 0x082f49,
      emissive: 0x0284c7,
      emissiveIntensity: 0.25,
      roughness: 0.2,
      metalness: 0.8,
      transparent: true,
      opacity: 0.45,
      flatShading: true,
    });
    const facetMesh = new THREE.Mesh(facetGeo, facetMat);
    rootGroup.add(facetMesh);

    // Layer C: Central Quantum Neural Core (Glowing Dense Polyhedron)
    const coreGeo = new THREE.OctahedronGeometry(0.9, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.8,
      roughness: 0.3,
      metalness: 0.9,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // Layer D: Thin Orbital Rings
    const ringGeo1 = new THREE.RingGeometry(2.7, 2.73, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.25,
    });
    const ringMesh1 = new THREE.Mesh(ringGeo1, ringMat);
    ringMesh1.rotation.x = Math.PI / 3;
    rootGroup.add(ringMesh1);

    const ringGeo2 = new THREE.RingGeometry(3.1, 3.12, 64);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.18,
    });
    const ringMesh2 = new THREE.Mesh(ringGeo2, ringMat2);
    ringMesh2.rotation.y = Math.PI / 4;
    ringMesh2.rotation.x = -Math.PI / 6;
    rootGroup.add(ringMesh2);

    // 5. Interactive Drag & Mouse Tracking State
    let isDragging = false;
    let previousPointerX = 0;
    let previousPointerY = 0;
    let targetRotationX = 0.2;
    let targetRotationY = 0.4;
    let currentRotationX = 0.2;
    let currentRotationY = 0.4;

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      previousPointerX = clientX;
      previousPointerY = clientY;
    };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      const deltaX = clientX - previousPointerX;
      const deltaY = clientY - previousPointerY;

      targetRotationY += deltaX * 0.008;
      targetRotationX += deltaY * 0.008;

      previousPointerX = clientX;
      previousPointerY = clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);

    domElement.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    // 6. Resize handling
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // 7. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      if (!reducedMotion && !isDragging) {
        // Continuous slow celestial rotation
        targetRotationY += delta * 0.25;
        targetRotationX += Math.sin(elapsedTime * 0.5) * 0.001;
      }

      // Parallax offset from parent mouse tracking
      const parallaxFactorX = mouseParallaxX * 0.015;
      const parallaxFactorY = mouseParallaxY * 0.015;

      // Smooth damping (lerp)
      currentRotationX += (targetRotationX + parallaxFactorY - currentRotationX) * 0.08;
      currentRotationY += (targetRotationY + parallaxFactorX - currentRotationY) * 0.08;

      rootGroup.rotation.x = currentRotationX;
      rootGroup.rotation.y = currentRotationY;

      // Internal counter-rotation of quantum core
      coreMesh.rotation.y = -elapsedTime * 0.6;
      coreMesh.rotation.z = elapsedTime * 0.4;

      // Gentle orbital breathing
      ringMesh1.rotation.z = elapsedTime * 0.2;
      ringMesh2.rotation.z = -elapsedTime * 0.15;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // 8. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      domElement.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      domElement.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);

      if (container && domElement.parentNode === container) {
        container.removeChild(domElement);
      }

      // Dispose geometries & materials
      outerGeo.dispose();
      wireframeGeo.dispose();
      wireframeMat.dispose();
      facetGeo.dispose();
      facetMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo1.dispose();
      ringMat.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      renderer.dispose();
    };
  }, [webglSupported, reducedMotion, mouseParallaxX, mouseParallaxY]);

  // Graceful fallback if WebGL is unavailable
  if (!webglSupported) {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <img
          src={heroImg}
          alt="Architectural System Artifact"
          className="w-4/5 h-4/5 object-contain filter drop-shadow-[0_20px_50px_rgba(6,182,212,0.25)] select-none"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing touch-none"
      title="Click and drag to rotate 3D neural architecture core"
      role="region"
      aria-label="Interactive 3D Neural Architecture Crystal"
    />
  );
};