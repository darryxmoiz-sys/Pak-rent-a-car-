'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView, animate } from 'framer-motion';

// Background drifts slower than the page: parallax. Works on touch (scroll-linked, no hover needed).
export function Parallax({ bg, children, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  return (
    <div ref={ref} className={`relative isolate overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="absolute -inset-y-[12%] inset-x-0 -z-10">{bg}</motion.div>
      {children}
    </div>
  );
}

export function Counter({ to, dec = 0, suffix = '' }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const c = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: (v) => setN(v) });
    return () => c.stop();
  }, [seen, to]);
  return <span ref={ref}>{n.toFixed(dec)}{suffix}</span>;
}

// A car that drives across the screen as the visitor scrolls.
export function RoadCar() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['-20%', '105%']);
  const spin = useTransform(scrollYProgress, [0, 1], [0, 1440]);
  return (
    <div ref={ref} className="relative h-24 overflow-hidden bg-navy" aria-hidden="true">
      <div className="road absolute inset-x-0 bottom-3 h-[3px]" />
      <motion.svg style={{ x }} viewBox="0 0 120 50" className="absolute bottom-4 left-0 h-14 w-32">
        <path d="M6 34h108v-8l-14-3-12-12H44L30 23l-20 3z" fill="#E10F1B" />
        <path d="M48 13h24l8 10H40z" fill="#DFE5EB" opacity=".85" />
        {[32, 90].map((cx) => (
          <motion.g key={cx} style={{ rotate: spin, originX: `${cx}px`, originY: '36px' }}>
            <circle cx={cx} cy="36" r="9" fill="#111217" stroke="#DFE5EB" strokeWidth="2" />
            <path d={`M${cx - 6} 36h12`} stroke="#DFE5EB" strokeWidth="2" />
          </motion.g>
        ))}
      </motion.svg>
    </div>
  );
}
