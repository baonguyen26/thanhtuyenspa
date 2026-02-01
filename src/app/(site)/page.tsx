"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight, Sparkles, Star, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CinematicHero } from "@/components/hero/CinematicHero";
import { FEATURED_SERVICES, BRAND_NAME, CONTACT_INFO, SPA_GALLERY } from "@/lib/constants";
import Image from "next/image";

export default function Home() {
    const { scrollYProgress } = useScroll();
    const smoothY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

    const opacity = useTransform(smoothY, [0, 0.15], [1, 0]);
    const scale = useTransform(smoothY, [0, 0.15], [1, 0.9]);
    const blur = useTransform(smoothY, [0, 0.15], ["blur(0px)", "blur(10px)"]);
    const outroX = useTransform(smoothY, [0.8, 1], [-200, 200]);

    return (
        <div className="bg-brand-black selection:bg-brand-gold selection:text-white">
            {/* Hero Section - Cinematic & Visual Focused */}
            <CinematicHero />

            {/* Visual Quote / Transition */}
            <section id="discover" className="py-40 px-6 bg-brand-black text-center relative overflow-hidden">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="max-w-4xl mx-auto relative z-10"
                >
                    <div className="text-brand-gold mb-12 flex justify-center">
                        <Sparkles size={40} />
                    </div>
                    <h2 className="text-4xl md:text-6xl font-serif font-medium text-white leading-tight mb-12">
                        &ldquo;Chúng tôi tin rằng cái đẹp thực sự bắt đầu từ sự tĩnh lặng của tâm hồn.&rdquo;
                    </h2>
                    <p className="text-zinc-500 uppercase tracking-[0.4em] text-xs">Thanh Tuyền Spa & Beauty</p>
                </motion.div>
                {/* Background Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-gold/5 rounded-full blur-[120px] -z-0" />
            </section>

            {/* Cinematic Image Showcase */}
            <section className="py-40 bg-brand-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center mb-40">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="order-2 md:order-1"
                        >
                            <span className="text-brand-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-6 block">Kế Thừa Sự Hoàn Hảo</span>
                            <h3 className="text-5xl md:text-7xl font-serif font-black text-brand-black mb-8 leading-[0.9]">
                                CHĂM SÓC <br /> <span className="italic">NHAN SẮC.</span>
                            </h3>
                            <p className="text-zinc-500 text-lg font-light leading-relaxed mb-12 max-w-md">
                                Với hơn 10 năm kinh nghiệm, chúng tôi kết hợp tinh hoa thảo mộc truyền thống cùng công nghệ làm đẹp hiện đại nhất để đánh thức vẻ đẹp tiềm ẩn trong bạn.
                            </p>
                            <Button variant="outline" className="border-brand-black text-brand-black px-12 py-6 rounded-full hover:bg-brand-black hover:text-white transition-all uppercase tracking-widest text-xs font-bold">
                                Tìm hiểu câu chuyện
                            </Button>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="relative aspect-[3/4] rounded-[4rem] overflow-hidden order-1 md:order-2 shadow-2xl"
                        >
                            <Image src={SPA_GALLERY[1]} alt="Spa Treatment" fill className="object-cover transition-transform duration-1000 hover:scale-105" />
                            <div className="absolute inset-0 bg-black/10" />
                        </motion.div>
                    </div>

                    {/* Full Width Cinematic Image */}
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="relative h-[60vh] rounded-[4rem] overflow-hidden mb-40 shadow-2xl group"
                    >
                        <Image src={SPA_GALLERY[4]} alt="Atmosphere" fill className="object-cover group-hover:scale-105 transition-transform duration-[2s]" />
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                            <span className="text-brand-gold font-bold uppercase tracking-[0.5em] text-xs mb-6">Trải Nghiệm Sự Tĩnh Lặng</span>
                            <h3 className="text-4xl md:text-7xl font-serif font-black text-white uppercase italic tracking-tighter">
                                SỰ TĨNH LẶNG TUYỆT ĐỐI.
                            </h3>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="relative aspect-[3/4] rounded-[4rem] overflow-hidden shadow-2xl"
                        >
                            <Image src={SPA_GALLERY[2]} alt="Calmness" fill className="object-cover transition-transform duration-1000 hover:scale-105" />
                            <div className="absolute inset-0 bg-black/10" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                        >
                            <span className="text-brand-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-6 block">Không Khí</span>
                            <h3 className="text-5xl md:text-7xl font-serif font-black text-brand-black mb-8 leading-[0.9]">
                                KHÔNG GIAN <br /> <span className="italic">TĨNH LẶNG.</span>
                            </h3>
                            <p className="text-zinc-500 text-lg font-light leading-relaxed mb-12 max-w-md">
                                Mỗi ngóc ngách tại Thanh Tuyền đều được thiết kế để mang lại sự thư thái tuyệt đối cho khách hàng ngay từ khi bước chân qua cửa.
                            </p>
                            <Button variant="outline" className="border-brand-black text-brand-black px-12 py-6 rounded-full hover:bg-brand-black hover:text-white transition-all uppercase tracking-widest text-xs font-bold">
                                Tham quan không gian
                            </Button>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Boutique Services Section */}
            <section className="py-40 bg-brand-black text-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-32">
                        <h2 className="text-7xl md:text-9xl font-serif font-black tracking-tighter opacity-10 leading-none">THỰC ĐƠN.</h2>
                        <div className="text-right max-w-sm">
                            <p className="text-brand-gold text-[10px] uppercase tracking-[0.4em] font-bold mb-4">Trải Nghiệm Thủ Công</p>
                            <p className="text-zinc-500 font-light italic">Liệu trình được cá nhân hóa để phù hợp nhất với tình trạng sức khỏe và làn da của riêng bạn.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
                        {FEATURED_SERVICES.map((service, idx) => (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="group relative h-[600px] overflow-hidden border-r border-white/5 last:border-none"
                            >
                                <Image src={service.image} alt={service.title} fill className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000 group-hover:opacity-80" />
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent" />

                                <div className="absolute bottom-12 left-12 right-12">
                                    <span className="text-brand-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">0{idx + 1}</span>
                                    <h4 className="text-4xl font-serif font-bold mb-6 group-hover:text-brand-gold transition-colors">{service.title}</h4>
                                    <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                        <span className="text-xl font-bold">{service.price}</span>
                                        <Link href="/booking" className="w-12 h-12 rounded-full bg-white text-brand-black flex items-center justify-center hover:bg-brand-gold transition-colors">
                                            <ArrowRight size={20} />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us - Using Shadcn-like Cards */}
            <section className="py-40 bg-brand-cream overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-24">
                        <span className="text-brand-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-6 block">Cam Kết Của Chúng Tôi</span>
                        <h2 className="text-4xl md:text-6xl font-serif font-black text-brand-black">Tại sao chọn chúng tôi?</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <Card className="h-full bg-white/50 backdrop-blur-sm border-none hover:shadow-xl transition-all duration-500 overflow-hidden group">
                                <CardHeader>
                                    <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center mb-6 text-brand-gold group-hover:bg-brand-gold group-hover:text-white transition-colors duration-500">
                                        <Star size={24} />
                                    </div>
                                    <CardTitle className="text-2xl mb-4 text-brand-black">Chuyên môn cao</CardTitle>
                                    <CardDescription className="text-zinc-600 leading-relaxed">
                                        Đội ngũ kỹ thuật viên được đào tạo bài bản, có chứng chỉ hành nghề và nhiều năm kinh nghiệm.
                                    </CardDescription>
                                </CardHeader>
                            </Card>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <Card className="h-full bg-white/50 backdrop-blur-sm border-none hover:shadow-xl transition-all duration-500 overflow-hidden group">
                                <CardHeader>
                                    <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center mb-6 text-brand-gold group-hover:bg-brand-gold group-hover:text-white transition-colors duration-500">
                                        <Sparkles size={24} />
                                    </div>
                                    <CardTitle className="text-2xl mb-4 text-brand-black">Sản phẩm Organic</CardTitle>
                                    <CardDescription className="text-zinc-600 leading-relaxed">
                                        Sử dụng 100% thảo mộc tự nhiên và các sản phẩm chăm sóc da cao cấp, an toàn cho mọi loại da.
                                    </CardDescription>
                                </CardHeader>
                            </Card>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <Card className="h-full bg-white/50 backdrop-blur-sm border-none hover:shadow-xl transition-all duration-500 overflow-hidden group">
                                <CardHeader>
                                    <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center mb-6 text-brand-gold group-hover:bg-brand-gold group-hover:text-white transition-colors duration-500">
                                        <ChevronDown size={24} className="rotate-180" />
                                    </div>
                                    <CardTitle className="text-2xl mb-4 text-brand-black">Công nghệ hiện đại</CardTitle>
                                    <CardDescription className="text-zinc-600 leading-relaxed">
                                        Cập nhật liên tục các công nghệ làm đẹp tiên tiến nhất từ Hàn Quốc và Nhật Bản.
                                    </CardDescription>
                                </CardHeader>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-40 bg-brand-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-24">
                        <span className="text-brand-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-6 block">Khách hàng nói gì về chúng tôi</span>
                        <h2 className="text-4xl md:text-6xl font-serif font-black text-brand-black tracking-tight">Cảm nhận khách hàng</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { name: "Minh Anh", text: "Dịch vụ gội đầu dưỡng sinh ở đây thực sự xuất sắc. Tôi cảm thấy nhẹ nhõm hẳn sau một ngày làm việc căng thẳng.", role: "Khách hàng thường xuyên" },
                            { name: "Thu Trang", text: "Không gian sang trọng, yên tĩnh và nhân viên cực kỳ nhiệt tình. Tôi rất hài lòng với liệu trình chăm sóc da.", role: "Khách hàng mới" },
                            { name: "Hoàng Yến", text: "Sản phẩm thảo mộc ở đây rất thơm và an toàn. Da mình nhạy cảm nhưng dùng xong thấy rất mướt và không bị kích ứng.", role: "Khách hàng thân thiết" },
                        ].map((testimonial, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <Card className="border-zinc-100 shadow-none hover:shadow-2xl transition-all duration-500 bg-zinc-50/50">
                                    <CardContent className="pt-8">
                                        <div className="flex text-brand-gold mb-6">
                                            {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                                        </div>
                                        <p className="text-zinc-600 italic mb-8 leading-relaxed">"{testimonial.text}"</p>
                                        <div className="flex items-center space-x-4">
                                            <div className="w-12 h-12 rounded-full bg-brand-gold/20 flex items-center justify-center font-bold text-brand-gold">
                                                {testimonial.name[0]}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-brand-black">{testimonial.name}</h4>
                                                <p className="text-xs text-zinc-400 uppercase tracking-widest">{testimonial.role}</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Image Gallery Grid */}
            <section className="py-20 bg-brand-white overflow-hidden">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
                    {SPA_GALLERY.map((img, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className={`relative aspect-[4/5] overflow-hidden rounded-2xl group ${idx % 2 === 1 ? 'mt-12' : ''}`}
                        >
                            <Image src={img} alt="Spa Gallery" fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-brand-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                <Sparkles className="text-white" size={32} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Cinematic Outro */}
            <section className="h-screen flex items-center justify-center bg-brand-white relative overflow-hidden">
                <div className="text-center relative z-10">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1.5 }}
                    >
                        <h2 className="text-[12vw] font-serif font-black text-brand-black uppercase leading-[0.8] mb-12">
                            Tìm Lại <br /> <span className="gold-text-gradient italic">Vẻ Đẹp Rạng Ngời.</span>
                        </h2>
                        <Button size="lg" className="px-20 py-10 text-2xl rounded-full bg-brand-black text-white hover:bg-brand-gold hover:text-brand-black transition-all shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
                            <Link href="/booking">Đặt Lịch Ngay</Link>
                        </Button>
                    </motion.div>
                </div>
                {/* Parallax Background Text */}
                <motion.div
                    style={{ x: outroX }}
                    className="absolute inset-0 flex items-center justify-center text-[30vw] font-serif font-black text-zinc-50 pointer-events-none -z-0 opacity-50 whitespace-nowrap"
                >
                    THANHTUYEN
                </motion.div>
            </section>
        </div>
    );
}
