"use client";

import { use } from "react";
import { SERVICES_DATA } from "@/lib/data/services";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ProcessTimeline } from "@/components/services/ProcessTimeline";
import { PricingTable } from "@/components/services/PricingTable";
import { FAQAccordion } from "@/components/services/FAQAccordion";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const service = SERVICES_DATA.find((s) => s.slug === slug);

    if (!service) {
        notFound();
    }

    // Parallax logic for Hero
    const { scrollY } = useScroll();
    const heroY = useTransform(scrollY, [0, 500], [0, 200]);
    const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.5]);

    return (
        <div className="bg-white min-h-screen">
            {/* Hero Section - Article Style */}
            <div className="relative h-[80vh] w-full overflow-hidden">
                <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0">
                    <Image
                        src={service.heroImage}
                        alt={service.title}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/40" />
                </motion.div>

                {/* Hero Content */}
                <div className="absolute inset-0 flex flex-col justify-end pb-32 px-6 max-w-7xl mx-auto z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <Link href="/services" className="inline-flex items-center text-white/80 hover:text-brand-gold mb-8 transition-colors text-sm font-bold uppercase tracking-widest group">
                            <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                            Quay lại dịch vụ
                        </Link>
                        <h1 className="text-5xl md:text-8xl font-serif font-black text-white mb-6 leading-[0.9]">
                            {service.title}
                        </h1>
                        <p className="text-xl md:text-2xl text-zinc-200 font-light max-w-2xl leading-relaxed">
                            {service.shortDescription}
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Content Layout: Main + Sidebar */}
            <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-12 gap-16">

                {/* Main Content (Article) */}
                <div className="lg:col-span-8 space-y-24">

                    {/* Introduction */}
                    <section>
                        <h2 className="text-brand-gold font-bold uppercase tracking-[0.3em] text-xs mb-8 flex items-center gap-2">
                            <Sparkles size={14} /> Tổng Quan
                        </h2>
                        <p className="text-2xl font-serif font-medium leading-relaxed text-brand-black mb-12">
                            {service.richDescription}
                        </p>

                        {/* Benefits Grid */}
                        <div className="bg-brand-cream/50 p-10 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-6">
                            {service.benefits.map((benefit, idx) => (
                                <div key={idx} className="flex items-center space-x-3">
                                    <CheckCircle2 className="text-brand-gold flex-shrink-0" size={20} />
                                    <span className="font-medium text-brand-black">{benefit}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Process Timeline */}
                    <section id="process">
                        <div className="flex items-end justify-between mb-12 border-b border-zinc-100 pb-6">
                            <h2 className="text-4xl font-serif font-bold text-brand-black">Quy Trình</h2>
                            <span className="text-zinc-400 font-mono text-sm">0{service.steps.length} Bước</span>
                        </div>
                        <ProcessTimeline steps={service.steps} />
                    </section>

                    {/* Gallery Grid (Mini) */}
                    <section>
                        <div className="grid grid-cols-2 gap-4">
                            {service.gallery.map((img, idx) => (
                                <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden group">
                                    <Image src={img} alt="Gallery" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Pricing */}
                    <section id="pricing">
                        <div className="flex items-end justify-between mb-12 border-b border-zinc-100 pb-6">
                            <h2 className="text-4xl font-serif font-bold text-brand-black">Bảng Giá</h2>
                        </div>
                        <PricingTable options={service.pricing} />
                    </section>

                    {/* FAQ */}
                    <section id="faq">
                        <div className="flex items-end justify-between mb-12 border-b border-zinc-100 pb-6">
                            <h2 className="text-4xl font-serif font-bold text-brand-black">Hỏi Đáp</h2>
                        </div>
                        <FAQAccordion faqs={service.faqs} />
                    </section>
                </div>

                {/* Sidebar (Sticky Booking) */}
                <div className="lg:col-span-4 relative">
                    <div className="sticky top-32 space-y-8">
                        <div className="bg-brand-black text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                            <h3 className="text-2xl font-serif font-bold mb-2">Trải nghiệm ngay</h3>
                            <p className="text-zinc-400 text-sm mb-8 font-light">Đặt lịch trực tuyến để nhận ưu đãi và giữ chỗ tốt nhất.</p>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-center text-sm text-zinc-300">
                                    <Clock size={16} className="mr-3 text-brand-gold" />
                                    <span>Thời gian: {service.pricing[0].duration}</span>
                                </div>
                                <div className="flex items-center text-sm text-zinc-300">
                                    <CheckCircle2 size={16} className="mr-3 text-brand-gold" />
                                    <span>Tư vấn miễn phí</span>
                                </div>
                            </div>

                            <Button className="w-full bg-brand-gold text-brand-black hover:bg-white transition-colors font-bold uppercase tracking-widest py-6 rounded-xl">
                                <Link href="/booking">Đặt Lịch Ngay</Link>
                            </Button>
                        </div>

                        {/* Quick Navigation */}
                        <div className="hidden lg:block pl-4 border-l-2 border-zinc-100">
                            <h4 className="font-bold text-xs uppercase tracking-widest text-zinc-400 mb-4">Mục Lục</h4>
                            <ul className="space-y-3 text-sm">
                                <li><a href="#process" className="text-zinc-600 hover:text-brand-black transition-colors block py-1">Quy trình thực hiện</a></li>
                                <li><a href="#pricing" className="text-zinc-600 hover:text-brand-black transition-colors block py-1">Bảng giá chi tiết</a></li>
                                <li><a href="#faq" className="text-zinc-600 hover:text-brand-black transition-colors block py-1">Câu hỏi thường gặp</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
