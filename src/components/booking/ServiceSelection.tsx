"use client";

import { useBookingStore } from "@/lib/store/booking-store";
import { FEATURED_SERVICES } from "@/lib/constants";
import { motion } from "framer-motion";
import { Sparkles, Clock, Tag } from "lucide-react";
import Image from "next/image";

export function ServiceSelection() {
    const { selectService, selectedService } = useBookingStore();

    return (
        <div className="w-full max-w-5xl mx-auto">
            <h2 className="text-3xl font-serif font-black text-brand-black mb-8 text-center">
                Chọn Dịch Vụ
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {FEATURED_SERVICES.map((service) => (
                    <motion.div
                        key={service.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => selectService({ ...service, duration: service.duration, price: service.price })}
                        className={`
                            relative h-[400px] rounded-2xl overflow-hidden cursor-pointer
                            border-2 transition-all duration-300 group
                            ${selectedService?.id === service.id
                                ? "border-brand-gold shadow-2xl"
                                : "border-transparent hover:border-brand-gold/30"}
                        `}
                    >
                        {/* Background Image */}
                        <Image
                            src={service.image}
                            alt={service.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent" />

                        {/* Content */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                            <div className="flex items-center space-x-2 text-brand-gold mb-2 text-xs font-bold uppercase tracking-widest">
                                <Sparkles size={12} />
                                <span>{service.category}</span>
                            </div>
                            <h3 className="text-2xl font-serif font-bold mb-3 group-hover:text-brand-gold transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-zinc-300 text-sm line-clamp-2 mb-4 font-light">
                                {service.description}
                            </p>

                            <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                <div className="flex items-center space-x-2 text-sm">
                                    <Clock size={16} className="text-brand-gold" />
                                    <span>{service.duration}</span>
                                </div>
                                <div className="flex items-center space-x-2 text-sm font-bold text-brand-gold">
                                    <Tag size={16} />
                                    <span>{service.price}</span>
                                </div>
                            </div>
                        </div>

                        {/* Selection Indicator */}
                        {selectedService?.id === service.id && (
                            <div className="absolute top-4 right-4 bg-brand-gold text-brand-black text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-fade-in">
                                Đang chọn
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
