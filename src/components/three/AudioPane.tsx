import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useAchievementState } from '@/hooks/use-achievement-state';
import { useResponsivePane } from '@/hooks/use-responsive-pane';

interface PaneProps {
  onClose: () => void;
}

const AudioPane = ({ onClose }: PaneProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const { unlockAchievement } = useAchievementState();
  const { style, distanceFactor, isMobile } = useResponsivePane(900, 600);

  useEffect(() => {
    unlockAchievement('dj');
  }, [unlockAchievement]);

  useFrame((state) => {
    if (groupRef.current) {
        const time = state.clock.getElapsedTime();
        groupRef.current.position.y = Math.sin(time * 1.5) * 0.1;
        groupRef.current.rotation.x = Math.sin(time * 0.5) * 0.02;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 10]}>
      <Html transform position={[0, 0, 0]} distanceFactor={distanceFactor} zIndexRange={[100, 0]} style={style}>
         <div className={`w-full h-full bg-black/90 text-white relative rounded-xl border border-cyan-500/50 backdrop-blur-md flex flex-col ${isMobile ? 'p-4' : 'p-8'}`}>
            <button onClick={onClose} aria-label="Close Pane" className="absolute top-4 right-4 text-cyan-500 hover:text-white text-xl font-bold z-50">[ X ]</button>
            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-10 text-cyan-400 tracking-widest text-center">[ AUDIO ]</h2>
            
            <div className="flex-1 flex flex-col justify-center items-center gap-4 md:gap-6 overflow-y-auto">
                <div className="text-white/75 text-center max-w-2xl text-sm md:text-lg leading-relaxed space-y-4">
                    <p>
                        Audio is my other instrument. Years of production and sound design
                        shape how I think about timing, feedback and feel in an interface.
                    </p>
                    <p>
                        Every glass hit on this site is synthesized live with the Web Audio API:
                        a sine voice picked from a D-minor scale with a 200ms envelope, so the
                        room never plays the same phrase twice.
                    </p>
                    <p className="text-cyan-300/80 font-mono text-xs md:text-sm uppercase tracking-widest">
                        New music project in the works.
                    </p>
                </div>
            </div>
         </div>
      </Html>
    </group>
  );
};
export default AudioPane;
