"use client";

import React, { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
    Float,
    MeshTransmissionMaterial,
    useTexture,
    Environment,
    Sparkles,
    PerspectiveCamera,
} from "@react-three/drei";
import * as THREE from "three";
import { SPA_GALLERY } from "@/lib/constants";

// Error boundary component for Three.js
class SceneErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
    constructor(props: { children: React.ReactNode }) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError() {
        return { hasError: true };
    }
    componentDidCatch(error: any) {
        console.error("Three.js Scene Error:", error);
    }
    render() {
        if (this.state.hasError) {
            return (
                <div className="absolute inset-0 flex items-center justify-center bg-brand-black text-brand-gold/20 font-serif text-2xl uppercase tracking-widest">
                    Visual Experience Loading...
                </div>
            );
        }
        return this.props.children;
    }
}

function ImagePortal({ url, position, rotation, scale = [1, 1, 1] }: any) {
    const meshRef = useRef<THREE.Group>(null!);
    // Load texture with explicit CORS handling
    const texture = useTexture(url) as THREE.Texture;

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        meshRef.current.position.y += Math.sin(time + position[0]) * 0.002;
        meshRef.current.rotation.y += Math.cos(time * 0.5 + position[1]) * 0.001;
    });

    return (
        <group ref={meshRef} position={position} rotation={rotation}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                {/* 3D Frame / Portal Effect */}
                <mesh scale={[scale[0] * 1.05, scale[1] * 1.05, 0.1]}>
                    <boxGeometry />
                    <MeshTransmissionMaterial
                        backside
                        samples={8}
                        resolution={256}
                        transmission={1}
                        roughness={0}
                        thickness={0.2}
                        ior={1.2}
                        chromaticAberration={0.02}
                        anisotropy={0.1}
                        distortion={0.1}
                        color="#C5A059"
                    />
                </mesh>

                {/* The Image Mesh */}
                <mesh scale={[scale[0], scale[1], 1]} position={[0, 0, 0.06]}>
                    <planeGeometry />
                    <meshBasicMaterial map={texture} transparent opacity={0.9} toneMapped={false} />
                </mesh>
            </Float>
        </group>
    );
}

function SceneContent() {
    return (
        <>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1.5} color="#C5A059" />
            <Environment preset="studio" />

            <Suspense fallback={null}>
                {/* Gallery Portals */}
                <ImagePortal
                    url={SPA_GALLERY[0]}
                    position={[0, 0, 0]}
                    scale={[3, 4]}
                    rotation={[0, 0, 0]}
                />

                <ImagePortal
                    url={SPA_GALLERY[1]}
                    position={[-4, 2, -2]}
                    scale={[2, 2.5]}
                    rotation={[0, 0.2, 0]}
                />

                <ImagePortal
                    url={SPA_GALLERY[2]}
                    position={[4, -1, -2]}
                    scale={[2.5, 2]}
                    rotation={[0, -0.2, 0]}
                />

                <ImagePortal
                    url={SPA_GALLERY[3]}
                    position={[-3, -3, -3]}
                    scale={[2, 1.5]}
                    rotation={[0.1, 0.1, 0]}
                />
            </Suspense>

            <Sparkles
                count={100}
                scale={15}
                size={2}
                speed={0.2}
                color="#C5A059"
                opacity={0.4}
            />
        </>
    );
}

export function HeroScene() {
    return (
        <div className="absolute inset-0 z-0 bg-brand-black">
            <SceneErrorBoundary>
                <Canvas shadows dpr={[1, 2]}>
                    <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
                    <SceneContent />
                </Canvas>
            </SceneErrorBoundary>
        </div>
    );
}
