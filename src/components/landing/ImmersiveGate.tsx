'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

// The whole 3D experience (three.js, R3F, howler, framer-motion, convex) lives
// behind this import, so none of it ships with the landing page.
const loadMainView = () => import('@/components/MainView');
const MainView = dynamic(loadMainView, { ssr: false });

interface GateContext {
  enter: () => void;
  prefetch: () => void;
}

const Ctx = createContext<GateContext | null>(null);

export function useImmersiveGate() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useImmersiveGate must be used inside <ImmersiveGate>');
  return ctx;
}

let prefetched = false;
function prefetchExperience() {
  if (prefetched) return;
  prefetched = true;
  void loadMainView();
}

/**
 * Renders the server-rendered recruiter hero first. The immersive 3D site only
 * loads when the visitor asks for it (or arrives with ?enter).
 */
export default function ImmersiveGate({ hero }: { hero: React.ReactNode }) {
  const [entered, setEntered] = useState(false);

  const enter = useCallback(() => {
    prefetchExperience();
    setEntered(true);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('enter')) enter();
  }, [enter]);

  return (
    <Ctx.Provider value={{ enter, prefetch: prefetchExperience }}>
      {entered ? <MainView autoEnter /> : hero}
    </Ctx.Provider>
  );
}

export function EnterExperienceButton({ className, children }: { className?: string; children: React.ReactNode }) {
  const { enter, prefetch } = useImmersiveGate();
  return (
    <button
      type="button"
      onClick={enter}
      onPointerEnter={prefetch}
      onFocus={prefetch}
      onTouchStart={prefetch}
      className={className}
    >
      {children}
    </button>
  );
}
