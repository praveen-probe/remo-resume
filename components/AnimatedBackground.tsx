'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

interface BlobConfig {
  id: number;
  color: string;
  size: number;
  originX: number;
  originY: number;
  delay: number;
}

interface BlobPosition {
  x: string;
  y: string;
}

const DARK_BLOBS: BlobConfig[] = [
  { id: 0, color: 'rgba(239,68,68,0.6)', size: 500, originX: 15, originY: 25, delay: 0 },
  { id: 1, color: 'rgba(59,130,246,0.55)', size: 450, originX: 82, originY: 18, delay: 0.15 },
  { id: 2, color: 'rgba(234,179,8,0.5)', size: 400, originX: 72, originY: 75, delay: 0.3 },
  { id: 3, color: 'rgba(34,197,94,0.55)', size: 480, originX: 25, originY: 78, delay: 0.45 },
  { id: 4, color: 'rgba(168,85,247,0.5)', size: 420, originX: 50, originY: 48, delay: 0.6 },
];

const LIGHT_BLOBS: BlobConfig[] = [
  { id: 0, color: 'rgba(239,68,68,0.35)', size: 500, originX: 15, originY: 25, delay: 0 },
  { id: 1, color: 'rgba(59,130,246,0.35)', size: 450, originX: 82, originY: 18, delay: 0.15 },
  { id: 2, color: 'rgba(234,179,8,0.3)', size: 400, originX: 72, originY: 75, delay: 0.3 },
  { id: 3, color: 'rgba(34,197,94,0.35)', size: 480, originX: 25, originY: 78, delay: 0.45 },
  { id: 4, color: 'rgba(168,85,247,0.3)', size: 420, originX: 50, originY: 48, delay: 0.6 },
];

export default function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDark, setIsDark] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [blobPositions, setBlobPositions] = useState<BlobPosition[]>([]);

  const cursorRef = useRef({ x: 50, y: 50 });
  const idleDriftRef = useRef({ x: 0, y: 0 });
  const idleTimeRef = useRef(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    setMounted(true);

    // Check dark mode
    const checkDark = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    checkDark();
    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    // Check reduced motion
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handleReduce = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handleReduce);

    // Check mobile
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => {
      observer.disconnect();
      mq.removeEventListener('change', handleReduce);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // Cursor tracking
  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      cursorRef.current = {
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      };
      idleTimeRef.current = 0;
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => container.removeEventListener('pointermove', handlePointerMove);
  }, [reducedMotion]);

  // Animation loop: compute blob positions at 60fps
  useEffect(() => {
    if (reducedMotion) return;

    const blobs = isDark ? DARK_BLOBS : LIGHT_BLOBS;
    const activeBlobs = isMobile ? blobs.filter((_, i) => i % 2 === 0) : blobs;

    const update = () => {
      const { x: cx, y: cy } = cursorRef.current;
      idleTimeRef.current += 1 / 60;

      // After 2s idle, start organic drifting
      if (idleTimeRef.current > 2) {
        const t = idleTimeRef.current;
        idleDriftRef.current = {
          x: Math.sin(t * 0.15) * 15 + Math.sin(t * 0.07) * 8,
          y: Math.cos(t * 0.12) * 12 + Math.sin(t * 0.09) * 10,
        };
      } else if (idleTimeRef.current < 0.5) {
        // Quickly return drift to zero when moving
        idleDriftRef.current = {
          x: idleDriftRef.current.x * 0.95,
          y: idleDriftRef.current.y * 0.95,
        };
      }

      const { x: dx, y: dy } = idleDriftRef.current;

      const positions = activeBlobs.map((blob) => {
        // Blend: origin offset + cursor influence + idle drift
        const ox = blob.originX;
        const oy = blob.originY;
        const px = 50 + (ox - 50) * 0.3 + (cx - 50) * 0.12 + dx;
        const py = 50 + (oy - 50) * 0.3 + (cy - 50) * 0.12 + dy;
        return { x: `${px}%`, y: `${py}%` };
      });

      setBlobPositions(positions);
      rafRef.current = requestAnimationFrame(update);
    };

    rafRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isDark, isMobile, reducedMotion]);

  if (!mounted) return null;

  if (reducedMotion) {
    return (
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 via-blue-500/5 via-yellow-500/5 via-green-500/5 to-purple-500/5 dark:from-red-500/10 dark:via-blue-500/10 dark:via-yellow-500/10 dark:via-green-500/10 dark:to-purple-500/10" />
      </div>
    );
  }

  const blobs = isDark ? DARK_BLOBS : LIGHT_BLOBS;
  const activeBlobs = isMobile ? blobs.filter((_, i) => i % 2 === 0) : blobs;

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {activeBlobs.map((blob, i) => (
        <motion.div
          key={blob.id}
          className="absolute rounded-full"
          style={{
            width: isMobile ? blob.size * 0.6 : blob.size,
            height: isMobile ? blob.size * 0.6 : blob.size,
            background: `radial-gradient(circle at 40% 40%, ${blob.color}, transparent 70%)`,
            filter: 'blur(60px)',
            willChange: 'transform, opacity',
            translateX: '-50%',
            translateY: '-50%',
          }}
          animate={{
            x: blobPositions[i]?.x ?? '50%',
            y: blobPositions[i]?.y ?? '50%',
            scale: [1, 1.05, 0.98, 1.02, 1],
            opacity: isDark ? [0.6, 0.8, 0.65, 0.75, 0.6] : [0.4, 0.55, 0.42, 0.5, 0.4],
          }}
          transition={{
            x: { type: 'spring', stiffness: 25, damping: 12, mass: 2, delay: blob.delay },
            y: { type: 'spring', stiffness: 25, damping: 12, mass: 2, delay: blob.delay },
            scale: { duration: 8, repeat: Infinity, ease: 'easeInOut', delay: blob.delay },
            opacity: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: blob.delay },
          }}
        />
      ))}
    </div>
  );
}