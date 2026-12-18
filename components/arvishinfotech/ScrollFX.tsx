'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Scroll-linked motion for the Arvish Infotech pages. Nothing here is time-based, so it reverses when the visitor
// scrolls back up. Markup opts in with data attributes:
//   [data-turn]  children swing in from alternating sides
//   [data-pile]  children stack like cards, the earlier ones tilting back
//   [data-slide] the element drifts sideways into place
//   [data-steps] the line fills as the list scrolls past
//   Cards and blocks on the inner pages (.page) tilt back in 3D as they enter and leave the screen.
// Off completely when the visitor prefers reduced motion.
const clamp = (x: number) => Math.max(0, Math.min(1, x));

export function ScrollFX() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const turn = Array.from(document.querySelectorAll<HTMLElement>('[data-turn] > *'));
    const piles = Array.from(document.querySelectorAll<HTMLElement>('[data-pile]')).map(
      (p) => Array.from(p.children) as HTMLElement[]
    );
    const slide = Array.from(document.querySelectorAll<HTMLElement>('[data-slide]'));
    const steps = document.querySelector<HTMLElement>('[data-steps]');
    // Uses the separate `rotate` and `translate` properties, so it never clashes with the transforms above.
    const depth = Array.from(document.querySelectorAll<HTMLElement>('.page .grid > .card, .page .block')).filter(
      (el) => !el.closest('[data-turn], [data-pile]')
    );
    let raf = 0;

    const move = () => {
      raf = 0;
      const h = window.innerHeight;
      turn.forEach((c, i) => {
        const k = 1 - clamp((h - c.getBoundingClientRect().top) / (h * 0.4));
        const d = i % 2 ? 1 : -1;
        c.style.transform = `perspective(800px) translateX(${d * k * 50}px) rotateY(${-d * k * 40}deg)`;
      });
      piles.forEach((pile) =>
        pile.slice(0, -1).forEach((c, i) => {
          const k = clamp(
            1 - (pile[i + 1].getBoundingClientRect().top - c.getBoundingClientRect().top) / c.offsetHeight
          );
          c.style.transform = `perspective(900px) rotateX(${-10 * k}deg) scale(${1 - 0.07 * k})`;
        })
      );
      slide.forEach((el) => {
        const k = 1 - clamp((h - el.getBoundingClientRect().top) / (h * 0.6));
        el.style.transform = `translateX(${-k * 60}px)`;
      });
      depth.forEach((el) => {
        const r = el.getBoundingClientRect();
        const k = Math.max(-1, Math.min(1, (r.top + r.height / 2 - h / 2) / (h / 2)));
        el.style.rotate = `1 0 0 ${(k * 9).toFixed(2)}deg`;
        el.style.translate = `0 0 ${(-Math.abs(k) * 50).toFixed(1)}px`;
      });
      if (steps) {
        const r = steps.getBoundingClientRect();
        steps.style.setProperty('--p', String(clamp((h * 0.7 - r.top) / r.height)));
      }
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(move);
    };

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    move();
    return () => {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      depth.forEach((el) => {
        el.style.rotate = '';
        el.style.translate = '';
      });
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return null;
}
