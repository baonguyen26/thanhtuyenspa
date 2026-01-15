"use client";

import React, { useRef, Suspense } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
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
                    Đang tải trải nghiệm thị giác...
                </div>
            );
        }
        return this.props.children;
    }
}

function ImagePortal({ url, position, rotation, scale = [1, 1, 1] }: any) {
    const meshRef = useRef<THREE.Group>(null!);

    // Load texture with explicit anonymous CORS
    const texture = useLoader(THREE.TextureLoader, url, (loader: any) => {
        loader.setCrossOrigin("anonymous");
    }) as THREE.Texture;

    if (texture) {
        (texture as any).colorSpace = THREE.SRGBColorSpace;
    }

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
    const cameraRef = useRef<THREE.PerspectiveCamera>(null!);

    useFrame((state) => {
        const { mouse } = state;
        // Subtle camera movement based on mouse position
        cameraRef.current.position.x = THREE.MathUtils.lerp(cameraRef.current.position.x, mouse.x * 2, 0.05);
        cameraRef.current.position.y = THREE.MathUtils.lerp(cameraRef.current.position.y, mouse.y * 2, 0.05);
        cameraRef.current.lookAt(0, 0, 0);
    });

    return (
        <>
            <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 0, 8]} fov={50} />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={2.5} color="#C5A059" />
            <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#F5E6CA" />
            <Environment preset="studio" />

            <Suspense fallback={null}>
                {/* Floating Glass Bubbles for Depth */}
                <Float speed={4} rotationIntensity={1} floatIntensity={2}>
                    <mesh position={[-5, 2, -5]}>
                        <sphereGeometry args={[0.3, 32, 32]} />
                        <MeshTransmissionMaterial
                            transmission={1}
                            thickness={0.5}
                            roughness={0}
                            ior={1.5}
                            chromaticAberration={0.05}
                            color="#C5A059"
                        />
                    </mesh>
                </Float>
                <Float speed={3} rotationIntensity={0.5} floatIntensity={1.5}>
                    <mesh position={[5, -3, -4]}>
                        <sphereGeometry args={[0.5, 32, 32]} />
                        <MeshTransmissionMaterial
                            transmission={1}
                            thickness={0.5}
                            roughness={0}
                            ior={1.5}
                            chromaticAberration={0.05}
                            color="#F5E6CA"
                        />
                    </mesh>
                </Float>

                {/* Gallery Portals */}
                <ImagePortal
                    url={SPA_GALLERY[0]}
                    position={[0, 0, 0]}
                    scale={[3, 4]}
                    rotation={[0, 0, 0]}
                />

                <ImagePortal
                    url={SPA_GALLERY[1]}
                    position={[-4.5, 1.5, -2]}
                    scale={[2.2, 2.8]}
                    rotation={[0, 0.3, 0]}
                />

                <ImagePortal
                    url={SPA_GALLERY[2]}
                    position={[4.5, -0.5, -2]}
                    scale={[2.8, 2.2]}
                    rotation={[0, -0.3, 0]}
                />

                <ImagePortal
                    url={SPA_GALLERY[3]}
                    position={[-3.5, -3.5, -3]}
                    scale={[2.5, 1.8]}
                    rotation={[0.2, 0.2, 0]}
                />

                <ImagePortal
                    url={SPA_GALLERY[4]}
                    position={[3.5, 3.5, -3]}
                    scale={[2, 2.5]}
                    rotation={[-0.2, -0.2, 0]}
                />
            </Suspense>

            <Sparkles
                count={150}
                scale={20}
                size={1.5}
                speed={0.3}
                color="#C5A059"
                opacity={0.3}
            />
        </>
    );
}

export function HeroScene() {
    return (
        <div className="absolute inset-0 z-0 bg-brand-black/95">
            <SceneErrorBoundary>
                <Canvas shadows dpr={[1, 2]}>
                    <SceneContent />
                </Canvas>
            </SceneErrorBoundary>
            {/* Dark vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />
        </div>
    );
}
