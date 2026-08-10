/**
 * A small, self-contained 3D "pulse orb" for the homepage hero — a wireframe
 * icosahedron (medical/network motif) around a softly glowing sphere that
 * beats like a heartbeat. Built on raw three.js (already a project
 * dependency) rather than adding @react-three/fiber for one component.
 *
 * Deliberately defensive: if WebGL isn't available or anything in three.js
 * throws, this silently renders nothing rather than breaking the page —
 * it's decoration, never load-bearing. Also honors prefers-reduced-motion.
 * Reserved for marketing pages (Home/About) — kept off Emergency/CallGuide/
 * GuidedFlowPlayer so those stay as fast and lean as possible.
 */
import { useEffect, useRef } from 'react';

export default function Hero3D({ size = 260, className = '' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    let renderer, mesh, glow, frameId;
    let cancelled = false;

    (async () => {
      try {
        const THREE = await import('three');
        if (cancelled || !containerRef.current) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
        camera.position.z = 6;

        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(size, size);
        container.appendChild(renderer.domElement);

        const wireGeo = new THREE.IcosahedronGeometry(1.7, 1);
        const wireMat = new THREE.MeshStandardMaterial({
          color: 0x2563eb,
          wireframe: true,
          transparent: true,
          opacity: 0.6,
        });
        mesh = new THREE.Mesh(wireGeo, wireMat);
        scene.add(mesh);

        const glowGeo = new THREE.SphereGeometry(1.05, 32, 32);
        const glowMat = new THREE.MeshBasicMaterial({
          color: 0x14b8a6,
          transparent: true,
          opacity: 0.28,
        });
        glow = new THREE.Mesh(glowGeo, glowMat);
        scene.add(glow);

        const light = new THREE.PointLight(0xffffff, 2.2);
        light.position.set(3, 3, 5);
        scene.add(light);
        scene.add(new THREE.AmbientLight(0xffffff, 0.7));

        let t = 0;
        const animate = () => {
          t += 0.016;
          mesh.rotation.x += 0.0025;
          mesh.rotation.y += 0.004;
          const beat = 1 + Math.sin(t * 2.2) * 0.07;
          glow.scale.setScalar(beat);
          renderer.render(scene, camera);
          frameId = requestAnimationFrame(animate);
        };
        animate();
      } catch {
        // WebGL/three unavailable for any reason — this is pure decoration,
        // so we just leave the container empty instead of surfacing an error.
      }
    })();

    return () => {
      cancelled = true;
      if (frameId) cancelAnimationFrame(frameId);
      if (renderer) {
        renderer.dispose();
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, [size]);

  return (
    <div
      ref={containerRef}
      className={`flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  );
}
