'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Scroll-linked 3D entrance for mouse users. Phones (touch) and visitors who prefer reduced motion get a
 * plain block: tilting large sections on every scroll frame stutters on phones.
 */
export function ScrollTilt({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const [mouse, setMouse] = useState(false);
  useEffect(() => setMouse(window.matchMedia('(pointer: fine)').matches), []);

  if (reduce || !mouse) return <div className={className}>{children}</div>;
  return <Tilt className={className}>{children}</Tilt>;
}

function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 60%'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [44, 0]);

  return (
    <motion.div
      ref={ref}
      data-tilt=""
      className={className}
      style={{ rotateX, y, transformPerspective: 900, transformOrigin: '50% 100%' }}
    >
      {children}
    </motion.div>
  );
}
