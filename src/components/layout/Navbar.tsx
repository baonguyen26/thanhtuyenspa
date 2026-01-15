"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { BRAND_NAME, NAVIGATION_LINKS, CONTACT_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
                isScrolled
                    ? "bg-brand-white/90 backdrop-blur-md shadow-sm xl:py-4"
                    : "bg-transparent py-6"
            )}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="group" onClick={() => setIsMobileMenuOpen(false)}>
                    <h1 className={cn(
                        "text-2xl font-serif font-bold tracking-tighter transition-colors duration-300",
                        isScrolled ? "text-brand-black" : "text-brand-white"
                    )}>
                        THANH <span className="text-brand-gold group-hover:text-brand-gold-light transition-colors">TUYỀN</span>
                    </h1>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-8">
                    {NAVIGATION_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "text-sm font-medium uppercase tracking-widest transition-colors",
                                isScrolled
                                    ? "text-brand-black hover:text-brand-gold"
                                    : "text-brand-white/80 hover:text-brand-gold"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Button variant={isScrolled ? "primary" : "outline"} size="sm" className={cn(!isScrolled && "border-white text-white hover:bg-white hover:text-brand-black")}>
                        <Link href="/booking" className="flex items-center">
                            <Phone className="w-4 h-4 mr-2" />
                            Đặt lịch
                        </Link>
                    </Button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className={cn(
                        "md:hidden transition-colors",
                        isScrolled || isMobileMenuOpen ? "text-brand-black" : "text-brand-white"
                    )}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="absolute top-full left-0 right-0 bg-brand-white border-t border-brand-black/5 p-6 md:hidden shadow-2xl overflow-hidden"
                    >
                        <div className="flex flex-col space-y-6">
                            {NAVIGATION_LINKS.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-xl font-serif font-bold text-brand-black border-b border-brand-black/5 pb-2"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-brand-gold font-bold mb-2">Liên hệ ngay</p>
                                <a href={`tel:${CONTACT_INFO.phone}`} className="text-2xl font-bold text-brand-black">
                                    {CONTACT_INFO.phone}
                                </a>
                            </div>
                            <Button variant="primary" className="w-full py-6 text-lg">
                                <Link href="/booking" onClick={() => setIsMobileMenuOpen(false)}>
                                    Đặt lịch hẹn
                                </Link>
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
