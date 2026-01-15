"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight, Sparkles, Star, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroScene } from "@/components/three/HeroScene";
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
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <HeroScene />

        {/* Subtle Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-brand-black/60 pointer-events-none" />

        <motion.div
          style={{ opacity, scale, filter: blur }}
          className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="flex items-center justify-center space-x-4 mb-8"
          >
            <div className="h-[1px] w-12 bg-brand-gold/50" />
            <span className="text-brand-gold text-xs font-bold uppercase tracking-[0.6em]">Premium Wellness</span>
            <div className="h-[1px] w-12 bg-brand-gold/50" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className="text-[12vw] md:text-[8vw] font-serif font-black leading-none mb-12 tracking-tighter text-white uppercase"
          >
            The Art of <br />
            <span className="italic gold-text-gradient">Relaxation.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-8"
          >
            <Button size="lg" className="px-10 py-6 rounded-full gold-gradient text-brand-black font-bold uppercase tracking-widest hover:scale-105 transition-transform border-none shadow-2xl">
              <Link href="/booking">Reserve Now</Link>
            </Button>
            <Link href="#discover" className="text-white/60 hover:text-white transition-colors text-xs uppercase tracking-widest font-bold">
              Explore Experiences
            </Link>
          </motion.div>
        </motion.div>

        {/* Floating Discover Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-12 left-6 md:left-12 flex items-center space-x-4 text-white/40"
        >
          <div className="h-20 w-[1px] bg-white/20 relative">
            <motion.div
              animate={{ top: ["0%", "100%", "0%"] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute left-0 w-full h-1/4 bg-brand-gold"
            />
          </div>
          <span className="text-[10px] uppercase tracking-[0.3em] vertical-text">Discover</span>
        </motion.div>
      </section>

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
              <span className="text-brand-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-6 block">Legacy of Excellence</span>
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
              <span className="text-brand-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-6 block">Atmosphere</span>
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
            <h2 className="text-7xl md:text-9xl font-serif font-black tracking-tighter opacity-10 leading-none">THE MENU.</h2>
            <div className="text-right max-w-sm">
              <p className="text-brand-gold text-[10px] uppercase tracking-[0.4em] font-bold mb-4">Handcrafted Experiences</p>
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

      {/* Cinematic Outro */}
      <section className="h-screen flex items-center justify-center bg-brand-white relative overflow-hidden">
        <div className="text-center relative z-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            <h2 className="text-[12vw] font-serif font-black text-brand-black uppercase leading-[0.8] mb-12">
              Find Your <br /> <span className="gold-text-gradient italic">Inner Glow.</span>
            </h2>
            <Button size="lg" className="px-20 py-10 text-2xl rounded-full bg-brand-black text-white hover:bg-brand-gold hover:text-brand-black transition-all shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
              <Link href="/booking">Book Now</Link>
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
