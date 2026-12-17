"use client";

import React, { useState, useEffect, forwardRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { audioEngine } from '@/lib/audio/audio';

export const MuteButton = forwardRef<HTMLButtonElement, { onFocus?: () => void, onBlur?: () => void }>((props, ref) => {
    // Sound is off by default; audio is only fetched once the visitor turns it on.
    const [isMuted, setIsMuted] = useState(true);

    useEffect(() => {
        setIsMuted(audioEngine.getIsMuted());
        return audioEngine.subscribe(setIsMuted);
    }, []);

    return (
        <button
            ref={ref}
            type="button"
            onClick={() => audioEngine.toggleMute()}
            onFocus={props.onFocus}
            onBlur={props.onBlur}
            aria-label={isMuted ? 'Turn sound on' : 'Turn sound off'}
            aria-pressed={!isMuted}
            className="fixed bottom-8 right-8 flex items-center gap-2 rounded-md px-2 py-1 font-mono text-xs uppercase tracking-widest text-white/60 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
        >
            {isMuted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
            <span>{isMuted ? 'Sound off' : 'Sound on'}</span>
        </button>
    );
});

MuteButton.displayName = 'MuteButton';
