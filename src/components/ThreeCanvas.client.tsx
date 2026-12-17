import React, { useRef, useEffect, useCallback, Suspense } from 'react';
import * as THREE from 'three';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { CubeCamera } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { audioEngine } from '@/lib/audio/audio';
import TiledWall from './three/TiledWall';
import Particles from './three/Particles';
import { Skybox, Rig, RoomEdges, Logo } from './three/Scene';
import SettingsPane from './three/SettingsPane';
import BioPane from './three/BioPane';
import ExperiencePane from './three/ExperiencePane';
import ExperimentsPane from './three/ExperimentsPane';
import AudioPane from './three/AudioPane';
import ForYouPane from './three/ForYouPane';
import AchievementWallPanel from './three/AchievementWallPanel';
import GameScene from './three/game/GameScene';
import GameHUD from './three/game/GameHUD';
import RubiksCube from './three/RubiksCube';
import Hinges from './three/Hinges';
import dynamic from 'next/dynamic';

const LornScroll = dynamic(() => import('./lornscroll/LornScroll'), { ssr: false });
import { useThreeCanvasState } from '@/hooks/use-three-canvas-state';
import { useAchievementState } from '@/hooks/use-achievement-state';
import { getWallConfig } from '@/lib/three/constants';
import { ViewMode } from '@/lib/view-types';
import { loadingProgress } from '@/lib/loading-progress';
import { usePrefersReducedMotion } from '@/hooks/use-reduced-motion';

/** Mounted inside <Suspense>: fires once the scene's assets resolved and a frame rendered. */
const SceneReady = ({ onReady }: { onReady: () => void }) => {
    const fired = useRef(false);
    useFrame(() => {
        if (!fired.current) {
            fired.current = true;
            onReady();
        }
    });
    return null;
};

/**
 * In frameloop="demand" (reduced motion), nothing re-renders on its own. Drei <Html>
 * panes need a few frames to measure and place themselves, so render briefly
 * whenever the view or viewport changes.
 */
const DemandKick = ({ deps }: { deps: unknown[] }) => {
    const invalidate = useThree((s) => s.invalidate);
    const size = useThree((s) => s.size);
    useEffect(() => {
        let raf = 0;
        const until = performance.now() + 600;
        const tick = () => {
            invalidate();
            if (performance.now() < until) raf = requestAnimationFrame(tick);
        };
        tick();
        return () => cancelAnimationFrame(raf);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [invalidate, size.width, size.height, ...deps]);
    return null;
};

interface SceneContentProps {
    onReady: () => void;
    showLogo: boolean;
    activeView: ViewMode;
    onCloseView: () => void;
    onNavigate: (view: ViewMode) => void;
    subscribeToHit: (callback: (position: THREE.Vector3) => void) => () => void;
    onParticleHit: (position: THREE.Vector3) => void;
    particleCount: number;
    mouseRef: React.MutableRefObject<[number, number]>;
    motionRef: React.MutableRefObject<[number, number, number]>;
    reflectionQuality: number;
}

const SceneContent = ({ onReady, showLogo, activeView, onCloseView, onNavigate, subscribeToHit, onParticleHit, particleCount, mouseRef, motionRef, reflectionQuality }: SceneContentProps) => {
    const { viewport, size } = useThree();
    const wallConfig = getWallConfig(viewport.width, viewport.height);
    const isMobile = size.width < 768;
    const cubeResolution = isMobile ? 64 : 128;

    const isHingesMode = activeView === 'hinges';

    return (
        <Suspense fallback={null}>
            <SceneReady onReady={onReady} />
            <DemandKick deps={[activeView, showLogo]} />
            {/* Hide main scene lighting in hinges mode - hinges provides its own */}
            {!isHingesMode && (
                <>
                    <ambientLight intensity={0.1} />
                    <hemisphereLight intensity={0.2} groundColor="black" />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} castShadow />
                </>
            )}

            {/* Hide tiled walls in hinges mode for dark environment */}
            {!isHingesMode && (
                <CubeCamera resolution={cubeResolution} frames={reflectionQuality} near={0.1} far={1000}>
                    {(texture) => (
                        <>
                            {Object.entries(wallConfig).map(([key, config]) => (
                                <TiledWall key={key} config={config} onHit={subscribeToHit} envMap={texture} />
                            ))}
                        </>
                    )}
                </CubeCamera>
            )}

            {activeView !== 'game' && activeView !== 'rubiks' && activeView !== 'hinges' && <Particles onHit={onParticleHit} count={particleCount} mouse={mouseRef} />}
            {!isHingesMode && <Skybox />}
            {activeView !== 'game' && activeView !== 'rubiks' && activeView !== 'hinges' && <Rig mouse={mouseRef} motion={motionRef} />}
            {/* <RoomEdges wallConfig={wallConfig} /> */}
            {showLogo && activeView !== 'game' && activeView !== 'rubiks' && activeView !== 'hinges' && <Logo />}
            {activeView !== 'game' && activeView !== 'rubiks' && activeView !== 'hinges' && <AchievementWallPanel />}

            {activeView === 'game' && <GameScene onClose={onCloseView} />}
            {activeView === 'rubiks' && <RubiksCube onClose={onCloseView} />}
            {activeView === 'hinges' && <Hinges onClose={onCloseView} />}
            {activeView === 'settings' && <SettingsPane onClose={onCloseView} />}
            {activeView === 'bio' && <BioPane onClose={onCloseView} />}
            {activeView === 'experience' && <ExperiencePane onClose={onCloseView} />}
            {activeView === 'experiments' && <ExperimentsPane onClose={onCloseView} onNavigate={onNavigate} />}
            {activeView === 'audio' && <AudioPane onClose={onCloseView} />}
            {activeView === 'foryou' && <ForYouPane onClose={onCloseView} />}

            <EffectComposer>
                <Bloom luminanceThreshold={0.3} luminanceSmoothing={0.9} height={100} intensity={0.4} />
            </EffectComposer>
        </Suspense>
    );
};

export default function ThreeCanvas({ onLoaded, showLogo, activeView, onCloseView, onNavigate }: { onLoaded: () => void, showLogo: boolean, activeView: ViewMode, onCloseView: () => void, onNavigate: (view: ViewMode) => void }) {
    const hitListeners = useRef(new Set<(position: THREE.Vector3) => void>()).current;
    const mouseRef = useRef<[number, number]>([0, 0]);
    const motionRef = useRef<[number, number, number]>([0, 0, 0]);
    const hitCount = useRef(0);
    const reducedMotion = usePrefersReducedMotion();
    // Interactive experiments (game, cube, hinges) still animate; the ambient scene doesn't.
    const ambientView = !['game', 'rubiks', 'hinges', 'lornscroll'].includes(activeView);
    const frameloop = reducedMotion && ambientView ? 'demand' : 'always';
    const { unlockAchievement } = useAchievementState();

    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            mouseRef.current = [
                (event.clientX / window.innerWidth) * 2 - 1,
                -(event.clientY / window.innerHeight) * 2 + 1,
            ];
        };

        const handleDeviceOrientation = (event: DeviceOrientationEvent) => {
            if (event.gamma === null || event.beta === null) return;
            const gamma = event.gamma;
            const beta = event.beta;
            const x = Math.min(Math.max(gamma, -45), 45) / 45;
            const y = Math.min(Math.max(beta - 45, -45), 45) / 45;
            motionRef.current = [x, -y, 0];
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('deviceorientation', handleDeviceOrientation);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('deviceorientation', handleDeviceOrientation);
        };
    }, []);

    useEffect(() => {
        loadingProgress.begin('init', 'Initializing engine');
        loadingProgress.complete('init');
        loadingProgress.begin('renderer', 'Preparing 3D renderer');
        return () => {
          audioEngine.fadeOut('background');
        };
    }, []);

    const handleSceneReady = useCallback(() => {
        loadingProgress.complete('renderer');
        loadingProgress.finish();
        onLoaded();
        // Returning visitors who turned sound on before: resume it.
        if (!audioEngine.getIsMuted()) void audioEngine.enable();
    }, [onLoaded]);

    const onParticleHit = useCallback((position: THREE.Vector3) => {
        hitListeners.forEach(listener => listener(position));
        audioEngine.playProceduralHit();
        hitCount.current += 1;
    }, [hitListeners]);

    useEffect(() => {
        const interval = setInterval(() => {
            if (hitCount.current > 20) {
                unlockAchievement('noisy-neighbor');
            }
            hitCount.current = 0;
        }, 5000);
        return () => clearInterval(interval);
    }, [unlockAchievement]);

    const subscribeToHit = useCallback((callback: (position: THREE.Vector3) => void) => {
        hitListeners.add(callback);
        return () => hitListeners.delete(callback);
    }, [hitListeners]);

    const {
        isPaused,
        particleCount,
        reflectionQuality,
        setIsPaused,
    } = useThreeCanvasState();

    return (
        <>
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: activeView !== 'home' ? 10 : -1,
                pointerEvents: 'none'
            }}>
                <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 25], fov: 75 }} frameloop={frameloop} style={{ pointerEvents: 'auto' }}>
                    <SceneContent
                        onReady={handleSceneReady}
                        showLogo={showLogo}
                        activeView={activeView}
                        onCloseView={onCloseView}
                        onNavigate={onNavigate}
                        subscribeToHit={subscribeToHit}
                        onParticleHit={onParticleHit}
                        particleCount={particleCount}
                        mouseRef={mouseRef}
                        motionRef={motionRef}
                        reflectionQuality={reflectionQuality}
                    />
                </Canvas>
            </div>
            {/* Render GameHUD outside Canvas for true fullscreen overlay */}
            {activeView === 'game' && <GameHUD onAbort={onCloseView} />}
            {activeView === 'lornscroll' && <LornScroll onClose={onCloseView} />}
        </>
    );
}
ThreeCanvas.displayName = 'ThreeCanvas';
