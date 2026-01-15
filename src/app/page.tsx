"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles, Play } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroScene } from "@/components/three/HeroScene";
import { FEATURED_SERVICES, BRAND_NAME, CONTACT_INFO } from "@/lib/constants";
import Image from "next/image";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <div className="bg-brand-white selection:bg-brand-gold selection:text-white overflow-hidden">
      {/* Hero Section - Bold & Unconventional */}
      <section className="relative min-h-screen flex items-center justify-center bg-brand-black pt-20">
        <HeroScene />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full h-full flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-brand-gold/30 text-brand-gold text-xs font-bold uppercase tracking-[0.4em] mb-8 bg-brand-gold/5 backdrop-blur-sm">
              Thanh Tuyền Spa & Beauty
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-[12vw] md:text-[8vw] font-serif font-black leading-[0.85] tracking-tighter text-white mb-10 mix-blend-difference"
          >
            VẺ ĐẸP <br />
            <span className="gold-text-gradient italic">THĂNG HOA</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6"
          >
            <Button size="lg" className="px-10 py-8 text-lg rounded-full shadow-[0_0_30px_rgba(197,160,89,0.3)]">
              <Link href="/booking" className="flex items-center">
                Khám phá ngay <ArrowRight className="ml-2 w-6 h-6" />
              </Link>
            </Button>
            <button className="flex items-center group text-white/60 hover:text-white transition-colors">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center mr-3 group-hover:border-brand-gold transition-colors">
                <Play className="w-4 h-4 text-brand-gold ml-1" />
              </div>
              <span className="text-sm font-bold uppercase tracking-widest">Xem Phim Ngắn</span>
            </button>
          </motion.div>
        </div>

        <motion.div
          style={{ y: y1 }}
          className="absolute -bottom-20 -left-20 text-[25vw] font-serif font-black text-white/5 pointer-events-none select-none whitespace-nowrap"
        >
          PREMIUM SPA
        </motion.div>
      </section>

      {/* Featured Numbers Section */}
      <section className="py-32 px-6 bg-brand-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 border-b border-zinc-100 pb-32">
          <div className="space-y-4">
            <div className="text-6xl font-serif font-bold text-brand-black">10+</div>
            <p className="text-zinc-500 font-light leading-relaxed">Năm kinh nghiệm trong lĩnh vực chăm sóc sắc đẹp chuyên sâu tại TP.HCM</p>
          </div>
          <div className="space-y-4">
            <div className="text-6xl font-serif font-bold text-brand-black">25k</div>
            <p className="text-zinc-500 font-light leading-relaxed">Khách hàng đã tin tưởng và trải nghiệm dịch vụ tại Thanh Tuyền Spa.</p>
          </div>
          <div className="space-y-4">
            <div className="text-6xl font-serif font-bold text-brand-black">100%</div>
            <p className="text-zinc-500 font-light leading-relaxed">Dưỡng chất sử dụng được nhập khẩu chính hãng và kiểm định nghiêm ngặt.</p>
          </div>
        </div>
      </section>

      {/* Asymmetrical Services Section */}
      <section className="py-32 bg-brand-cream relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-brand-gold font-bold uppercase tracking-[0.3em] text-xs mb-4 flex items-center">
                <Sparkles className="w-4 h-4 mr-2" /> Dịch vụ thượng lưu
              </h2>
              <h3 className="text-5xl md:text-7xl font-serif font-bold text-brand-black leading-tight">
                Đánh thức <br /> giác quan.
              </h3>
            </div>
            <p className="text-zinc-600 max-w-sm font-light italic border-l-2 border-brand-gold pl-6 py-2">
              Mỗi liệu trình là một cuộc hành trình khám phá vẻ đẹp tiềm ẩn bên trong tâm hồn và thể chất của bạn.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
            {/* Large Card */}
            <motion.div
              whileHover={{ y: -10 }}
              className="md:col-span-12 lg:col-span-8 bg-brand-black rounded-[2.5rem] overflow-hidden relative group min-h-[500px]"
            >
              <Image
                src={FEATURED_SERVICES[0].image}
                alt={FEATURED_SERVICES[0].title}
                fill
                className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black to-transparent" />
              <div className="absolute bottom-12 left-12 right-12">
                <span className="text-brand-gold font-bold uppercase tracking-widest text-xs mb-3 block">Chữ ký của Thanh Tuyền</span>
                <h4 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">{FEATURED_SERVICES[0].title}</h4>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-brand-black rounded-full">
                  Tìm hiểu liệu trình <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </motion.div>

            {/* Small Cards */}
            {FEATURED_SERVICES.slice(1).map((service, idx) => (
              <motion.div
                key={service.id}
                whileHover={{ y: -10 }}
                className="md:col-span-6 lg:col-span-4 bg-white rounded-[2rem] p-8 border border-zinc-100 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-brand-cream flex items-center justify-center text-brand-gold mb-8">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-serif font-bold text-brand-black mb-4">{service.title}</h4>
                  <p className="text-zinc-500 font-light text-sm leading-relaxed">&ldquo;{service.description}&rdquo;</p>
                </div>
                <div className="mt-12 flex justify-between items-center pt-6 border-t border-zinc-50">
                  <span className="text-xl font-bold text-brand-black">{service.price}</span>
                  <Link href="/booking" className="w-10 h-10 rounded-full bg-brand-black text-white flex items-center justify-center hover:bg-brand-gold transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Luxury Statement */}
      <section className="py-40 bg-white relative">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            style={{ y: y2 }}
            className="text-brand-gold/10 text-[15vw] font-serif font-black absolute inset-0 flex items-center justify-center -z-0 pointer-events-none"
          >
            LUXURY
          </motion.div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-black leading-tight italic">
              &ldquo;Vẻ đẹp không phải là sự hoàn hảo, mà là sự rạng rỡ từ bên trong tâm thái.&rdquo;
            </h2>
            <div className="w-20 h-1 bg-brand-gold mx-auto mt-12 mb-8" />
            <p className="text-zinc-400 font-medium uppercase tracking-[0.5em]">Tâm Tình Từ Thanh Tuyền</p>
          </div>
        </div>
      </section>

      {/* Call to Action - Unconventional */}
      <section className="p-6 md:p-12 mb-12">
        <div className="bg-brand-black rounded-[4rem] relative overflow-hidden p-12 md:p-32 text-center">
          <div className="absolute top-0 left-0 w-full h-full opacity-30">
            <Image
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=2070"
              alt="Spa atmosphere"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8">Sẵn lòng phục vụ bạn?</h2>
            <p className="text-zinc-400 mb-12 text-lg font-light">
              Hãy để chúng tôi chăm sóc và nuông chiều cơ thể bạn. Đặt lịch ngay hôm nay để nhận ưu đãi đặc biệt cho lần đầu trải nghiệm.
            </p>
            <Button size="lg" className="px-12 py-8 rounded-full text-xl gold-gradient border-none hover:scale-105 transition-transform">
              <Link href="/booking">Đặt lịch trải nghiệm</Link>
            </Button>
            <div className="mt-12 flex justify-center space-x-12">
              <div className="text-center">
                <p className="text-zinc-500 text-xs uppercase tracking-widest mb-2 font-bold">Hotline</p>
                <p className="text-white font-bold">{CONTACT_INFO.phone}</p>
              </div>
              <div className="text-center">
                <p className="text-zinc-500 text-xs uppercase tracking-widest mb-2 font-bold">Địa chỉ</p>
                <p className="text-white font-bold">Quận 1, TP.HCM</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
