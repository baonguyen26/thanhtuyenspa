"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SPA_GALLERY } from "@/lib/constants";

export function CinematicHero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={containerRef} className="relative min-h-screen flex flex-col md:flex-row bg-brand-black text-white overflow-hidden">
            {/* Ambient Glows */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-gold/10 rounded-full blur-[150px] pointer-events-none" />

            {/* Left Column: Sticky Content (40%) */}
            <div className="w-full md:w-[40%] relative min-h-[60vh] md:h-screen flex flex-col justify-center px-6 md:px-12 lg:px-20 py-20 z-10">
                <motion.div
                    style={{ opacity }}
                    className="flex flex-col items-start space-y-8"
                >
                    {/* Tagline */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex items-center space-x-4"
                    >
                        <div className="h-[1px] w-12 bg-brand-gold" />
                        <span className="text-brand-gold text-xs font-bold uppercase tracking-[0.4em]">Nghệ Thuật Thư Giãn</span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-serif font-black leading-[0.9] tracking-tight"
                    >
                        Thanh <br />
                        <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-brand-gold-light to-brand-gold">Tuyền.</span>
                    </motion.h1>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="text-zinc-400 text-sm md:text-lg max-w-sm font-light leading-relaxed"
                    >
                        Khám phá vẻ đẹp tiềm ẩn qua liệu trình chăm sóc da chuyên sâu và không gian tĩnh lặng tuyệt đối.
                    </motion.p>

                    {/* CTA Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    >
                        <Button size="lg" className="px-10 py-7 rounded-full bg-brand-gold text-brand-black font-bold uppercase tracking-widest text-xs hover:bg-white hover:scale-105 transition-all shadow-[0_10px_30px_rgba(197,160,89,0.3)]">
                            <Link href="/booking" className="flex items-center space-x-2">
                                <span>Đặt Lịch Ngay</span>
                                <ArrowRight size={16} />
                            </Link>
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="absolute bottom-12 left-12 flex items-center space-x-3 text-white/30"
                >
                    <span className="text-[10px] uppercase tracking-widest">Cuộn Xuống</span>
                    <div className="w-12 h-[1px] bg-white/20" />
                </motion.div>
            </div>

            {/* Right Column: Scrollable Visuals (60%) */}
            <div className="w-full md:w-[60%] relative h-[80vh] md:h-screen overflow-y-scroll no-scrollbar snap-y snap-mandatory bg-brand-black/50">
                {SPA_GALLERY.map((img, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true, margin: "-10%" }}
                        className="h-screen w-full relative snap-start flex items-center justify-center p-6 md:p-12"
                    >
                        <div className="relative w-full h-full rounded-[2rem] overflow-hidden shadow-2xl border border-white/10 group">
                            <Image
                                src={img}
                                alt={`Spa Experience ${idx + 1}`}
                                fill
                                className="object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                                sizes="(max-width: 768px) 100vw, 60vw"
                            />
                            {/* Glass Overlay on Hover */}
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />

                            {/* Floating Badge */}
                            <div className="absolute bottom-8 right-8 backdrop-blur-md bg-black/30 border border-white/10 px-6 py-3 rounded-full flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                                <Sparkles size={14} className="text-brand-gold" />
                                <span className="text-xs font-bold uppercase tracking-widest text-white">Trải Nghiệm</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

// Add utility for hiding scrollbar if needed in global css, or use inline style class 'no-scrollbar' if defined later. 
// For now relying on standard overflow-hidden on parent or user's css.
