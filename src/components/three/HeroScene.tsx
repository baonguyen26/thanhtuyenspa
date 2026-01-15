"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
    Float,
    MeshTransmissionMaterial,
    Sphere,
    Environment,
    Sparkles,
    ContactShadows,
    PerspectiveCamera
} from "@react-three/drei";
import * as THREE from "three";

function GlassOrb() {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        meshRef.current.rotation.x = Math.sin(time / 4) / 4;
        meshRef.current.rotation.y = Math.cos(time / 2) / 4;
        meshRef.current.position.y = Math.sin(time / 2) / 5;
    });

    return (
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
            <Sphere ref={meshRef} args={[1.2, 128, 128]} scale={1.5}>
                <MeshTransmissionMaterial
                    backside
                    samples={16}
                    resolution={512}
                    transmission={1}
                    roughness={0.1}
                    thickness={0.5}
                    ior={1.5}
                    chromaticAberration={0.06}
                    anisotropy={0.1}
                    distortion={0.5}
                    distortionScale={0.5}
                    temporalDistortion={0.5}
                    clearcoat={1}
                    attenuationDistance={0.5}
                    attenuationColor="#C5A059"
                    color="#ffffff"
                    background={new THREE.Color("#1C1C1C")}
                />
            </Sphere>
        </Float>
    );
}

function SceneLights() {
    return (
        <>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#C5A059" />
            <pointLight position={[-10, -10, -10]} intensity={1.5} color="#E2C38E" />
            <Environment preset="city" />
        </>
    );
}

export function HeroScene() {
    return (
        <div className="absolute inset-0 z-0 bg-brand-black">
            <Canvas shadows dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
                <SceneLights />
                <GlassOrb />
                <Sparkles
                    count={300}
                    scale={15}
                    size={1.5}
                    speed={0.3}
                    color="#C5A059"
                    opacity={0.3}
                />
                <ContactShadows
                    rotation={[Math.PI / 2, 0, 0]}
                    position={[0, -2.5, 0]}
                    opacity={0.4}
                    width={15}
                    height={15}
                    blur={2.5}
                    far={4.5}
                />
            </Canvas>
        </div>
    );
}
