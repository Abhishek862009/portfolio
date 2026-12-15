'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

/** Section heading that is revealed through a mask (400 ms) the first time it scrolls into view. */
export function MaskHeading({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <h2 className={className}>{children}</h2>;
  return (
    <motion.h2
      data-mask=""
      className={className}
      initial={{ clipPath: 'inset(0 0 100% 0)', y: 24 }}
      whileInView={{ clipPath: 'inset(-20% -5% -20% -5%)', y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.h2>
  );
}
