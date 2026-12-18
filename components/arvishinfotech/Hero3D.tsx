'use client';

import { useEffect, useRef } from 'react';

// Two interlocked metal chain links that join when the page opens and turn as the visitor scrolls.
// three.js is loaded on demand, after the page is usable, so it never blocks the first paint.
// If WebGL is missing or fails, the canvas is simply removed and the headline stands on its own.
export function Hero3D() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stop = false;
    let cleanup = () => {};

    import('three')
      .then((THREE) => {
        if (stop) return;
        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
        camera.position.z = 11.5;

        const geometry = new THREE.TorusGeometry(1, 0.27, 40, 120);
        const material = new THREE.MeshStandardMaterial({ color: 0xc8a15a, metalness: 0.75, roughness: 0.28 });
        const chain = new THREE.Group();
        const a = new THREE.Mesh(geometry, material);
        const b = new THREE.Mesh(geometry, material);
        a.scale.y = b.scale.y = 1.45;
        b.rotation.y = Math.PI / 2;
        chain.add(a, b);
        chain.rotation.z = -0.65;
        scene.add(chain);
        scene.add(new THREE.AmbientLight(0xffffff, 0.25));
        (
          [
            [0xffffff, 1.3, 4, 5, 6],
            [0xffd9a0, 1.1, -6, 0, 3],
            [0xffffff, 0.9, 2, -5, -4],
          ] as const
        ).forEach(([c, i, x, y, z]) => {
          const l = new THREE.DirectionalLight(c, i);
          l.position.set(x, y, z);
          scene.add(l);
        });

        // Wait for the loader to finish on a first visit; start at once otherwise.
        const seen = document.documentElement.classList.contains('bv-seen');
        const wait = still || seen ? 0 : Math.max(0, 2000 - performance.now());
        const t0 = performance.now() + wait;
        let visible = true;

        const draw = (now: number) => {
          const k = still ? 1 : Math.max(0, Math.min(1, (now - t0) / 900));
          const gap = 1.05 + Math.pow(1 - k, 4) * 4;
          a.position.y = gap;
          b.position.y = -gap;
          chain.rotation.y = 0.6 + (still ? 0 : window.scrollY * 0.006);
          renderer.render(scene, camera);
        };
        const resize = () => {
          const w = canvas.clientWidth;
          const h = canvas.clientHeight;
          if (!w || !h) return;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          draw(performance.now());
        };
        const observer = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
        observer.observe(canvas);
        const ro = new ResizeObserver(resize);
        ro.observe(canvas);
        resize();

        let raf = 0;
        if (!still) {
          const loop = (now: number) => {
            if (visible) draw(now);
            raf = requestAnimationFrame(loop);
          };
          raf = requestAnimationFrame(loop);
        }
        cleanup = () => {
          cancelAnimationFrame(raf);
          observer.disconnect();
          ro.disconnect();
          geometry.dispose();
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

  return <canvas ref={ref} aria-hidden="true" />;
}
