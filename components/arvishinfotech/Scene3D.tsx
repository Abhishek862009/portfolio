'use client';

import { useEffect, useRef } from 'react';
import type { Mesh } from 'three';

// A brass wireframe tunnel behind every Arvish Infotech page. The camera flies forward as the visitor scrolls down
// and back as they scroll up, so the motion is tied to the scroll position, not to time.
// three.js loads after the page is usable. With reduced motion the scene is drawn still and only changes on scroll;
// if WebGL is missing the canvas is removed and the page looks exactly as it did before.
export function Scene3D() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.matchMedia('(max-width: 700px)').matches;
    let stop = false;
    let cleanup = () => {};

    import('three')
      .then((THREE) => {
        if (stop) return;
        const renderer = (() => {
          try {
            return new THREE.WebGLRenderer({ canvas, antialias: !small, alpha: true, powerPreference: 'low-power' });
          } catch {
            return null;
          }
        })();
        if (!renderer) {
          canvas.remove();
          return;
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));

        const scene = new THREE.Scene();
        scene.fog = new THREE.Fog(0x000000, 5, 30);
        const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 60);
        camera.position.z = 5;

        // Brand brass (#c8a15a), thin lines, so text on top stays easy to read.
        const material = new THREE.MeshBasicMaterial({ color: 0xc8a15a, wireframe: true, transparent: true, opacity: 0.5 });
        const geometries = [
          new THREE.IcosahedronGeometry(1.4, 1),
          new THREE.TorusGeometry(1.2, 0.35, 10, 32),
          new THREE.OctahedronGeometry(1.5, 0),
          new THREE.TorusKnotGeometry(0.9, 0.28, 60, 8),
        ];

        // Fixed pseudo-random numbers so the scene looks the same on every visit.
        let seed = 7;
        const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

        const count = small ? 8 : 14;
        const gap = 4.2;
        const items: { mesh: Mesh; spin: number }[] = [];
        for (let i = 0; i < count; i++) {
          const mesh = new THREE.Mesh(geometries[i % geometries.length], material);
          const side = i % 2 ? 1 : -1;
          mesh.position.set(side * (small ? 1.6 + rnd() * 1.4 : 2.6 + rnd() * 3), (rnd() - 0.5) * 5, -i * gap);
          mesh.rotation.set(rnd() * 3, rnd() * 3, 0);
          items.push({ mesh, spin: 0.4 + rnd() * 0.8 });
          scene.add(mesh);
        }
        const travel = (count - 2) * gap;

        let max = 1;
        const measure = () => {
          max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        };
        let target = 0;
        let current = 0;
        const draw = (now: number) => {
          target = Math.min(1, Math.max(0, window.scrollY / max));
          current = still ? target : current + (target - current) * 0.07;
          camera.position.z = 5 - current * travel;
          camera.rotation.z = Math.sin(current * Math.PI * 2) * 0.1;
          items.forEach(({ mesh, spin }) => {
            mesh.rotation.y += still ? 0 : 0.0025 * spin;
            mesh.rotation.x = mesh.rotation.x + (still ? 0 : 0.0015 * spin) + (target - current) * 0.2;
          });
          renderer.render(scene, camera);
        };
        const resize = () => {
          const w = canvas.clientWidth;
          const h = canvas.clientHeight;
          if (!w || !h) return;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          measure();
          draw(performance.now());
        };

        const ro = new ResizeObserver(resize);
        ro.observe(canvas);
        ro.observe(document.body); // pages change height when their content loads
        resize();

        let raf = 0;
        const onScroll = () => {
          if (!raf) raf = requestAnimationFrame(() => ((raf = 0), draw(performance.now())));
        };
        let loop = 0;
        if (still) {
          window.addEventListener('scroll', onScroll, { passive: true });
        } else {
          const tick = (now: number) => {
            if (!document.hidden) draw(now);
            loop = requestAnimationFrame(tick);
          };
          loop = requestAnimationFrame(tick);
        }

        cleanup = () => {
          cancelAnimationFrame(loop);
          cancelAnimationFrame(raf);
          window.removeEventListener('scroll', onScroll);
          ro.disconnect();
          geometries.forEach((g) => g.dispose());
          material.dispose();
          renderer.dispose();
        };
      })
      .catch(() => canvas.remove());

    return () => {
      stop = true;
      cleanup();
    };
  }, []);

  return <canvas ref={ref} className="scene3d" aria-hidden="true" />;
}
