"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Instagram, Facebook, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SPA_GALLERY, CONTACT_INFO, SOCIAL_LINKS } from "@/lib/constants";
import Image from "next/image";

import { useState, useEffect } from "react";

export default function ComingSoonRoot() {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    return (
        <div className="relative min-h-screen bg-brand-black flex flex-col items-center justify-center overflow-hidden">
            {/* Background Image with Parallax-like effect */}
            <motion.div
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.4 }}
                transition={{ duration: 2 }}
                className="absolute inset-0 z-0"
            >
                <Image
                    src={SPA_GALLERY[0]}
                    alt="Coming Soon Background"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-brand-black/80 via-brand-black/40 to-brand-black/90" />
            </motion.div>

            {/* Floating Elements Animation */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {isMounted && [...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{
                            x: Math.random() * 100 + "%",
                            y: Math.random() * 100 + "%",
                            opacity: 0
                        }}
                        animate={{
                            y: ["-10%", "110%"],
                            opacity: [0, 0.3, 0]
                        }}
                        transition={{
                            duration: Math.random() * 10 + 20,
                            repeat: Infinity,
                            ease: "linear",
                            delay: Math.random() * 20
                        }}
                        className="absolute w-2 h-2 rounded-full bg-brand-gold blur-sm"
                    />
                ))}
            </div>

            {/* Content Container */}
            <div className="relative z-10 max-w-4xl w-full px-6 flex flex-col items-center text-center">
                {/* Logo Section */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="mb-16"
                >
                    <div className="flex flex-col items-center">
                        <span className="text-6xl md:text-8xl font-allura logo-gold-glow leading-[0.8] py-4">
                            Thanh Tuyền
                        </span>
                        <span className="text-sm md:text-lg font-poiret tracking-[0.5em] logo-gold-glow font-bold uppercase mt-2">
                            SPA BEAUTY
                        </span>
                    </div>
                </motion.div>

                {/* Coming Soon Text */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="space-y-6"
                >
                    <div className="flex items-center justify-center space-x-4 text-brand-gold mb-4">
                        <div className="h-[1px] w-8 md:w-16 bg-brand-gold/30" />
                        <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] font-bold">Không Gian Số Đang Được Hoàn Thiện</span>
                        <div className="h-[1px] w-8 md:w-16 bg-brand-gold/30" />
                    </div>

                    <h1 className="text-4xl md:text-7xl font-serif font-black text-white italic tracking-tight leading-none uppercase">
                        WEBSITE <span className="gold-text-gradient">SỚM RA MẮT.</span>
                    </h1>

                    <p className="text-zinc-400 text-sm md:text-lg max-w-xl mx-auto font-light leading-relaxed">
                        Chúng tôi đang tỉ mỉ xây dựng một không gian trực tuyến sang trọng để bạn có thể dễ dàng khám phá dịch vụ và đặt lịch làm đẹp. Hãy quay lại sớm nhé!
                    </p>
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="mt-16 flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6"
                >
                    <Button size="lg" className="px-12 py-7 rounded-full gold-gradient text-brand-black font-bold uppercase tracking-widest text-xs hover:scale-105 transition-transform border-none shadow-2xl">
                        <Link href="/home" className="flex items-center space-x-2">
                            <span>Xem Trước Website</span>
                            <ArrowRight size={16} />
                        </Link>
                    </Button>

                    <div className="flex items-center space-x-6">
                        <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-brand-gold hover:border-brand-gold transition-all duration-300">
                            <Facebook size={20} />
                        </a>
                        <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-brand-gold hover:border-brand-gold transition-all duration-300">
                            <Instagram size={20} />
                        </a>
                        <a href={`tel:${CONTACT_INFO.phone}`} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-brand-gold hover:border-brand-gold transition-all duration-300">
                            <Phone size={20} />
                        </a>
                    </div>
                </motion.div>

            </div>

            {/* Footer Overlay - Positioned relative to viewport */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.5 }}
                className="absolute bottom-12 left-0 right-0 flex flex-col items-center z-20"
            >
                <div className="flex items-center space-x-4 text-brand-gold/40">
                    <Sparkles size={14} />
                    <span className="text-[10px] md:text-xs uppercase tracking-[0.5em] font-medium">Nâng niu vẻ đẹp tự nhiên</span>
                    <Sparkles size={14} />
                </div>
            </motion.div>

            {/* Decorative Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-gold/5 rounded-full blur-[120px] pointer-events-none -z-0" />
        </div>
    );
}
