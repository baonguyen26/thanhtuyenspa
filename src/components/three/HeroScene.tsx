"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, GradientTexture, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function FluidShape() {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        meshRef.current.rotation.x = Math.sin(time / 4) / 4;
        meshRef.current.rotation.y = Math.cos(time / 2) / 4;
        meshRef.current.position.y = Math.sin(time / 2) / 10;
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <Sphere ref={meshRef} args={[1, 100, 100]} scale={2}>
                <MeshDistortMaterial
                    color="#C5A059"
                    speed={3}
                    distort={0.4}
                    radius={1}
                >
                    <GradientTexture
                        stops={[0, 0.5, 1]}
                        colors={["#C5A059", "#E2C38E", "#FDFBF7"]}
                    />
                </MeshDistortMaterial>
            </Sphere>
        </Float>
    );
}

export function HeroScene() {
    return (
        <div className="absolute inset-0 z-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }} dpr={[1, 2]}>
                <ambientLight intensity={1.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} />
                <pointLight position={[-10, -10, -10]} intensity={1} color="#E2C38E" />
                <FluidShape />
                <Sparkles
                    count={200}
                    scale={10}
                    size={2}
                    speed={0.4}
                    color="#C5A059"
                    opacity={0.5}
                />
            </Canvas>
        </div>
    );
}
