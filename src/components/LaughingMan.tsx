"use client";

import React, { useState, useEffect } from 'react';
import { loadingProgress, LoadingState } from '@/lib/loading-progress';
import LaughingManMark from './landing/LaughingManMark';
import { LAUGHING_MAN_QUOTES } from '@/lib/quotes';

interface LaughingManProps {
  loading: boolean;
  onLoadComplete?: () => void;
  /** Visitor already chose to enter (from the landing page): dismiss as soon as assets are ready. */
  autoEnter?: boolean;
}

const LaughingMan: React.FC<LaughingManProps> = ({ loading, onLoadComplete, autoEnter = false }) => {
  const [quote, setQuote] = useState('');
  const [waitingForClick, setWaitingForClick] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [progress, setProgress] = useState<LoadingState>({
    phase: 'init',
    detail: 'Initializing',
    progress: 0,
    complete: false,
  });

  const quotes = LAUGHING_MAN_QUOTES;

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  }, [quotes]);

  // Subscribe to loading progress
  useEffect(() => {
    const unsub = loadingProgress.subscribe((state) => {
      setProgress(state);
    });
    return unsub;
  }, []);

  // Sync waitingForClick with loading state via layout effect to avoid render-frame gap
  useEffect(() => {
    if (!loading && !waitingForClick && !dismissed) {
      setWaitingForClick(true);
    }
  }, [loading, waitingForClick, dismissed]);

  const handleEnter = () => {
    if (!waitingForClick) return;
    setDismissed(true);
    if (onLoadComplete) {
      setTimeout(onLoadComplete, 500);
    }
  };

  useEffect(() => {
    if (autoEnter && waitingForClick && !dismissed) {
      setDismissed(true);
      onLoadComplete?.();
    }
  }, [autoEnter, waitingForClick, dismissed, onLoadComplete]);

  // Also listen for any keypress
  useEffect(() => {
    if (!waitingForClick || dismissed) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      handleEnter();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [waitingForClick, dismissed]);

  // Preloader stays visible until user explicitly dismisses it.
  // This eliminates the flash caused by the 1-frame gap between
  // loading=false and waitingForClick=true.
  const isVisible = !dismissed;

  return (
    <div
      onClick={handleEnter}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgb(5, 10, 25)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999,
        transition: 'opacity 0.5s ease-out',
        opacity: isVisible ? 1 : 0,
        pointerEvents: isVisible ? 'all' : 'none',
        cursor: waitingForClick && !dismissed ? 'pointer' : 'default',
        padding: '24px',
        gap: '24px',
      }}
    >
      {/* SVG spinner — centered, capped so progress bar always shows */}
      <div style={{ flex: '0 1 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', maxHeight: 'calc(100vh - 160px)', overflow: 'hidden' }}>
        <LaughingManMark quote={quote} style={{ width: 'min(80vw, 500px)', height: 'min(80vw, 500px)' }} />

      </div>

      {/* Progress bar and status — below spinner in flex flow */}
      <div
        style={{
          flex: '0 0 auto',
          width: 'min(80%, 400px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          paddingBottom: '24px',
        }}
      >
          {/* Status text */}
          <span
            role="status"
            aria-live="polite"
            style={{
              color: waitingForClick && !dismissed ? '#ffffff' : '#00defe',
              fontSize: waitingForClick && !dismissed ? '16px' : '14px',
              fontFamily: 'monospace',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              opacity: 0.9,
              textAlign: 'center',
              animation: waitingForClick && !dismissed ? 'pulse 1.5s ease-in-out infinite' : 'none',
            }}
          >
            {waitingForClick && !dismissed ? '▶ CLICK OR PRESS ENTER' : progress.detail}
          </span>

          {/* Progress bar container */}
          <div
            style={{
              width: '100%',
              height: '6px',
              backgroundColor: 'rgba(0, 222, 254, 0.15)',
              borderRadius: '3px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${progress.progress}%`,
                backgroundColor: '#00defe',
                borderRadius: '3px',
                transition: 'width 0.3s ease-out',
                boxShadow: '0 0 8px rgba(0, 222, 254, 0.6)',
              }}
            />
          </div>

          {/* Percentage */}
          <span
            style={{
              color: 'rgba(0, 222, 254, 0.5)',
              fontSize: '11px',
              fontFamily: 'monospace',
            }}
          >
            {progress.progress}%
          </span>
      </div>
    </div>
  );
};

export default LaughingMan;
