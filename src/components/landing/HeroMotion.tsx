'use client';

import { useEffect } from 'react';

/**
 * Pointer/scroll parallax for the hero. Writes --px / --py (-1..1) and --sy (scroll px)
 * on the hero root; each scene layer multiplies them by its own depth, so near
 * layers travel further than far ones. Off for reduced motion.
 */
export function HeroParallax({ targetId }: { targetId: string }) {
  useEffect(() => {
    const root = document.getElementById(targetId);
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    // Phones: let device tilt stand in for the pointer when it's available.
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      tx = Math.max(-1, Math.min(1, e.gamma / 30));
      ty = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
    };
    const tick = () => {
      // Heavy easing: the scene drifts after the pointer, like a camera on a slow dolly.
      x += (tx - x) * 0.045;
      y += (ty - y) * 0.045;
      root.style.setProperty('--px', x.toFixed(4));
      root.style.setProperty('--py', y.toFixed(4));
      root.style.setProperty('--sy', String(window.scrollY));
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('deviceorientation', onTilt, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('deviceorientation', onTilt);
      cancelAnimationFrame(raf);
    };
  }, [targetId]);
  return null;
}
