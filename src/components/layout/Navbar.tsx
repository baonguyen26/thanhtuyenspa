"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { BRAND_NAME, NAVIGATION_LINKS } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { useEffect, useState } from "react";

export function Navbar() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    const backgroundColor = useTransform(
        scrollY,
        [0, 100],
        ["rgba(28, 28, 28, 0)", "rgba(28, 28, 28, 0.8)"]
    );

    const backdropFilter = useTransform(
        scrollY,
        [0, 100],
        ["blur(0px)", "blur(20px)"]
    );

    useEffect(() => {
        const unsubscribe = scrollY.on("change", (v) => {
            setIsScrolled(v > 50);
        });
        return () => unsubscribe();
    }, [scrollY]);

    return (
        <motion.nav
            style={{ backgroundColor, backdropFilter }}
            className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent"
            animate={{
                borderBottomColor: isScrolled ? "rgba(197, 160, 89, 0.1)" : "rgba(197, 160, 89, 0)",
                paddingTop: isScrolled ? "1rem" : "2rem",
                paddingBottom: isScrolled ? "1rem" : "2rem"
            }}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="flex items-center space-x-3 group">
                    <div className="flex flex-col items-center">
                        <span className="text-4xl md:text-5xl font-allura logo-gold-glow leading-[0.8] py-2">
                            Thanh Tuyền
                        </span>
                        <span className="text-[10px] md:text-xs font-poiret tracking-[0.4em] logo-gold-glow font-bold uppercase mt-1">
                            SPA BEAUTY
                        </span>
                    </div>
                </Link>

                <div className="hidden md:flex items-center space-x-12">
                    {NAVIGATION_LINKS.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/60 hover:text-brand-gold transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <Button size="sm" className="rounded-full gold-gradient text-brand-black font-bold uppercase tracking-widest text-[10px] px-6 py-5 border-none hover:scale-105 transition-transform">
                    <Link href="/booking">Đặt Lịch Ngay</Link>
                </Button>
            </div>
        </motion.nav>
    );
}
