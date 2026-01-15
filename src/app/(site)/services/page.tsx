"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Search, Filter, ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SERVICE_CATEGORIES, FEATURED_SERVICES, BRAND_TAGLINE } from "@/lib/constants";
import { cn } from "@/lib/utils";

// In a real app, this would come from a database/API
const ALL_SERVICES = [
    ...FEATURED_SERVICES,
    {
        id: "4",
        title: "Chăm sóc da mụn chuyên sâu",
        description: "Liệu trình đặc trị mụn, kháng viêm và phục hồi da tổn thương.",
        price: "450.000đ",
        duration: "90 phút",
        image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=2070",
        category: "skin-care",
    },
    {
        id: "5",
        title: "Làm đẹp Nails - Combo Cắt da & Sơn Gel",
        description: "Dịch vụ làm móng chuyên nghiệp với bộ sưu tập màu sơn cao cấp.",
        price: "150.000đ",
        duration: "45 phút",
        image: "https://images.unsplash.com/photo-1604654894611-6973b376cbde?auto=format&fit=crop&q=80&w=1974",
        category: "nails",
    },
    {
        id: "6",
        title: "Massage Cổ Vai Gáy",
        description: "Giải tỏa căng thẳng vùng cổ vai gáy cho dân văn phòng.",
        price: "250.000đ",
        duration: "45 phút",
        image: "https://images.unsplash.com/photo-1544161515-4af6b1d462c2?auto=format&fit=crop&q=80&w=2070",
        category: "massage",
    },
];

export default function ServicesPage() {
    const [selectedCategory, setSelectedCategory] = useState("all");

    const filteredServices = selectedCategory === "all"
        ? ALL_SERVICES
        : ALL_SERVICES.filter(service => service.category === selectedCategory);

    return (
        <div className="pb-24 pt-24">
            {/* Header */}
            <section className="bg-brand-black text-white py-20 px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl mx-auto"
                >
                    <h2 className="text-brand-gold font-serif text-lg tracking-widest uppercase mb-4">Danh mục dịch vụ</h2>
                    <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 italic">Yêu Chiều Bản Thân</h1>
                    <p className="text-zinc-400 max-w-2xl mx-auto font-light">
                        Khám phá các liệu trình chăm sóc sắc đẹp được thiết kế riêng cho bạn tại Thanh Tuyền.
                    </p>
                </motion.div>
            </section>

            <div className="max-w-7xl mx-auto px-6 mt-12">
                {/* Filters */}
                <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
                    <button
                        onClick={() => setSelectedCategory("all")}
                        className={cn(
                            "px-6 py-2 rounded-full border transition-all text-sm font-medium",
                            selectedCategory === "all"
                                ? "bg-brand-gold border-brand-gold text-white"
                                : "border-zinc-200 text-zinc-500 hover:border-brand-gold"
                        )}
                    >
                        Tất cả
                    </button>
                    {SERVICE_CATEGORIES.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setSelectedCategory(category.id)}
                            className={cn(
                                "px-6 py-2 rounded-full border transition-all text-sm font-medium",
                                selectedCategory === category.id
                                    ? "bg-brand-gold border-brand-gold text-white"
                                    : "border-zinc-200 text-zinc-500 hover:border-brand-gold"
                            )}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>

                {/* Services List */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredServices.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-white rounded-3xl overflow-hidden border border-zinc-100 group hover:shadow-xl transition-shadow"
                        >
                            <div className="relative h-56">
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-brand-black font-bold text-sm">
                                    {service.price}
                                </div>
                            </div>
                            <div className="p-8">
                                <div className="text-xs text-brand-gold uppercase tracking-widest mb-2 font-bold">
                                    {SERVICE_CATEGORIES.find(c => c.id === service.category)?.name}
                                </div>
                                <h3 className="text-xl font-serif font-bold mb-3 text-brand-black group-hover:text-brand-gold transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-zinc-500 text-sm font-light leading-relaxed mb-6 italic">
                                    &ldquo;{service.description}&rdquo;
                                </p>
                                <div className="flex items-center justify-between pt-6 border-t border-zinc-50">
                                    <span className="text-xs text-zinc-400 flex items-center">
                                        <Calendar className="w-3.5 h-3.5 mr-1" /> {service.duration}
                                    </span>
                                    <Button variant="ghost" size="sm" className="p-0 hover:bg-transparent group/btn">
                                        <span className="flex items-center text-brand-gold font-bold">
                                            Đặt lịch <ArrowRight className="ml-1 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                        </span>
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {filteredServices.length === 0 && (
                    <div className="text-center py-20 text-zinc-400">
                        Hiện chưa có dịch vụ trong danh mục này.
                    </div>
                )}
            </div>
        </div>
    );
}
