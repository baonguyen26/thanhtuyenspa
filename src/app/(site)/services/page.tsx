"use client";

import { SERVICES_DATA } from "@/lib/data/services";
import { ServiceCard } from "@/components/services/ServiceCard";
import { motion } from "framer-motion";

export default function ServicesPage() {
    return (
        <div className="min-h-screen bg-brand-cream pt-32 pb-20">
            {/* Header */}
            <div className="max-w-7xl mx-auto px-6 mb-20 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-brand-gold text-xs font-bold uppercase tracking-[0.4em] mb-6 block">
                        Thực Đơn Trị Liệu
                    </span>
                    <h1 className="text-5xl md:text-8xl font-serif font-black text-brand-black tracking-tight mb-8">
                        Dịch Vụ.
                    </h1>
                    <p className="text-zinc-500 max-w-2xl mx-auto text-lg font-light leading-relaxed">
                        Tận hưởng những liệu pháp chăm sóc sức khỏe và sắc đẹp được thiết kế riêng biệt, kết hợp tinh hoa truyền thống và công nghệ hiện đại.
                    </p>
                </motion.div>
            </div>

            {/* Service Grid - Masonry-ish */}
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {SERVICES_DATA.map((service, idx) => (
                        <ServiceCard key={service.id} service={service} index={idx} />
                    ))}
                </div>
            </div>

            {/* Simple CTA for Custom Request */}
            <div className="max-w-3xl mx-auto mt-32 text-center">
                <p className="text-zinc-400 text-sm uppercase tracking-widest mb-4">Bạn chưa tìm thấy dịch vụ phù hợp?</p>
                <a href="/contact" className="text-brand-black border-b border-brand-black pb-1 hover:text-brand-gold hover:border-brand-gold transition-colors font-bold">
                    Liên hệ tư vấn chi tiết
                </a>
            </div>
        </div>
    );
}
