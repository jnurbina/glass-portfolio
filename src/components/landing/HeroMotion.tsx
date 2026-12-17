'use client';

import React, { useEffect, useRef } from 'react';
import LaughingManMark from './LaughingManMark';
import { useImmersiveGate } from './ImmersiveGate';

/**
 * Pointer/scroll parallax for the hero. Writes --px / --py (-1..1) and --sy (scroll px)
 * on the hero root; CSS decides how far each layer travels. Off for reduced motion.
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
    const tick = () => {
      // Ease toward the pointer so the mark drifts rather than snaps.
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      root.style.setProperty('--px', x.toFixed(4));
      root.style.setProperty('--py', y.toFixed(4));
      root.style.setProperty('--sy', String(window.scrollY));
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [targetId]);
  return null;
}

/** The emblem doubles as the door into the 3D portfolio. Hovering spins the ring up. */
export function HeroMark() {
  const { enter, prefetch } = useImmersiveGate();
  const ref = useRef<HTMLButtonElement>(null);

  const setRate = (rate: number) => {
    const el = ref.current;
    if (!el) return;
    el.getAnimations({ subtree: true }).forEach((a) => {
      // Only the endless spins, not the one-off draw-in.
      if (a.effect?.getTiming().iterations === Infinity) a.updatePlaybackRate(rate);
    });
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={enter}
      onPointerEnter={() => { prefetch(); setRate(4); }}
      onPointerLeave={() => setRate(1)}
      onFocus={() => { prefetch(); setRate(4); }}
      onBlur={() => setRate(1)}
      aria-label="Enter the 3D portfolio"
      className="hero-mark-button"
    >
      <LaughingManMark intro faceSpin={false} pathId="heroRing" className="hero-mark-svg" />
    </button>
  );
}
