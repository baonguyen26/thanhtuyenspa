"use client";

import { ServiceDetail } from "@/lib/data/services";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface ServiceCardProps {
    service: ServiceDetail;
    index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            className="group relative aspect-[4/5] rounded-[2rem] overflow-hidden cursor-pointer"
        >
            <Link href={`/services/${service.slug}`}>
                <Image
                    src={service.heroImage}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

                <div className="absolute bottom-0 left-0 right-0 p-8 transform transition-transform duration-500 group-hover:-translate-y-2">
                    <span className="text-brand-gold text-[10px] uppercase tracking-[0.3em] font-bold mb-3 block opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                        Khám Phá
                    </span>
                    <h3 className="text-3xl font-serif font-bold text-white mb-4 leading-tight">
                        {service.title}
                    </h3>
                    <p className="text-zinc-300 text-sm line-clamp-2 mb-6 font-light opacity-80 group-hover:opacity-100">
                        {service.shortDescription}
                    </p>
                    <div className="flex items-center space-x-2 text-white text-xs uppercase tracking-widest font-bold border-b border-brand-gold w-fit pb-1 group-hover:text-brand-gold transition-colors">
                        <span>Chi Tiết</span>
                        <ArrowRight size={14} />
                    </div>
                </div>

                {/* Hover Glow */}
                <div className="absolute top-8 right-8 bg-white/10 backdrop-blur-md p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <Sparkles className="text-brand-gold" size={20} />
                </div>
            </Link>
        </motion.div>
    );
}
