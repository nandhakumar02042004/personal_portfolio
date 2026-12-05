import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * SpotlightHeading
 * Scroll-animated section heading with cursor-following circular spotlight outline reveal.
 */
export default function SpotlightHeading({
  children,
  outlineChildren,
  className = '',
  radius = 85,
  strokeColor = '#ff4829',
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleLeave = () => {
    setPos((prev) => ({ ...prev, active: false }));
  };

  const r = pos.active ? radius : 0;
  const baseMask = pos.active
    ? `radial-gradient(circle ${r}px at ${pos.x}px ${pos.y}px, transparent 0%, transparent 65%, #000 100%)`
    : undefined;
  const outlineMask = `radial-gradient(circle ${r}px at ${pos.x}px ${pos.y}px, #000 0%, #000 68%, transparent 100%)`;

  return (
    <motion.h2
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={`relative inline-block cursor-default select-none ${className}`}
    >
      <span
        className="relative z-0 block"
        style={
          baseMask
            ? {
                WebkitMaskImage: baseMask,
                maskImage: baseMask,
              }
            : undefined
        }
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-[opacity] duration-200"
        style={{
          color: 'transparent',
          WebkitTextStroke: `1.5px ${strokeColor}`,
          WebkitMaskImage: outlineMask,
          maskImage: outlineMask,
          opacity: pos.active ? 1 : 0,
        }}
      >
        {outlineChildren ?? children}
      </span>
    </motion.h2>
  );
}
