"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight, Sparkles, Play, Star, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroScene } from "@/components/three/HeroScene";
import { FEATURED_SERVICES, BRAND_NAME, CONTACT_INFO } from "@/lib/constants";
import Image from "next/image";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const smoothY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const textX1 = useTransform(smoothY, [0, 1], ["0%", "-50%"]);
  const textX2 = useTransform(smoothY, [0, 1], ["-50%", "0%"]);
  const opacity = useTransform(smoothY, [0, 0.2], [1, 0]);
  const scale = useTransform(smoothY, [0, 0.2], [1, 1.1]);

  return (
    <div className="bg-brand-black selection:bg-brand-gold selection:text-white">
      {/* Hero Section - Bold, 3D, Editorial */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <HeroScene />

        {/* Kinetic Background Text */}
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-center overflow-hidden opacity-20 select-none">
          <motion.div style={{ x: textX1 }} className="text-[20vw] font-serif font-black text-white whitespace-nowrap leading-none">
            THANH TUYỀN SPA BEAUTY WELLNESS LUXURY
          </motion.div>
          <motion.div style={{ x: textX2 }} className="text-[20vw] font-serif font-black text-brand-gold whitespace-nowrap leading-none outline-text">
            EXPERIENCE THE ART OF GLOWING SKIN
          </motion.div>
        </div>

        <motion.div
          style={{ opacity, scale }}
          className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center"
        >
          <motion.div
            initial={{ opacity: 0, letterSpacing: "1em" }}
            animate={{ opacity: 1, letterSpacing: "0.4em" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-brand-gold text-[10px] md:text-xs font-bold uppercase mb-12"
          >
            Private & Exclusive Beauty
          </motion.div>

          <h1 className="text-[15vw] md:text-[10vw] font-serif font-black leading-[0.8] mb-12 tracking-tighter text-white">
            PURE <br />
            <span className="italic gold-text-gradient">ZEN.</span>
          </h1>

          <div className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-8">
            <Button size="lg" className="px-12 py-8 text-xl rounded-full gold-gradient text-brand-black font-black hover:scale-105 transition-transform border-none shadow-[0_0_50px_rgba(197,160,89,0.4)]">
              <Link href="/booking">Book Experience</Link>
            </Button>
            <Link href="/services" className="text-white font-bold tracking-widest uppercase text-xs flex items-center group">
              View Menu <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40 flex flex-col items-center"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] mb-4">Scroll to discover</span>
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <ArrowDown size={20} />
          </motion.div>
        </motion.div>
      </section>

      {/* Experimental Marquee */}
      <div className="bg-brand-gold py-6 overflow-hidden border-y border-brand-gold/20">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex whitespace-nowrap text-brand-black font-black uppercase tracking-tighter text-2xl"
        >
          {[...Array(10)].map((_, i) => (
            <span key={i} className="mx-8 flex items-center">
              <Star className="w-6 h-6 mr-8 fill-current" />
              Gội đầu dưỡng sinh • Chăm sóc da chuyên sâu • Massage body đá nóng • Làm đẹp Nails
            </span>
          ))}
        </motion.div>
      </div>

      {/* Asymmetrical Layout Section */}
      <section className="py-40 bg-brand-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-20 items-center">
            <div className="md:col-span-12 lg:col-span-5 relative">
              <motion.div
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: -50 }}
                className="relative z-10"
              >
                <h2 className="text-8xl md:text-[10rem] font-serif font-black text-brand-black leading-[0.7] mb-12">
                  A <br /> NEW <br /> ERA.
                </h2>
                <p className="text-zinc-500 text-lg font-light leading-relaxed max-w-sm mb-12">
                  Thanh Tuyền không chỉ là một tiệm spa. Đó là một tuyên ngôn về phong cách sống, nơi vẻ đẹp được định nghĩa lại bằng sự tĩnh lặng và sang trọng.
                </p>
                <Button variant="outline" className="border-brand-black text-brand-black px-10 py-6 rounded-full hover:bg-brand-black hover:text-white transition-all">
                  Về chúng tôi
                </Button>
              </motion.div>
            </div>

            <div className="md:col-span-12 lg:col-span-7 flex flex-col space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div
                  whileHover={{ scale: 0.98 }}
                  className="aspect-[4/5] bg-zinc-200 rounded-[3rem] overflow-hidden relative"
                >
                  <Image src={FEATURED_SERVICES[1].image} alt="Spa" fill className="object-cover" />
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute top-8 left-8 text-white font-serif text-3xl font-bold">Facial <br /> Therapy</div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="aspect-[4/5] bg-brand-black rounded-[3rem] p-10 flex flex-col justify-end text-white"
                >
                  <Sparkles className="text-brand-gold w-12 h-12 mb-8" />
                  <h3 className="text-4xl font-serif font-bold mb-4 italic">The Signature.</h3>
                  <p className="text-zinc-500 font-light text-sm italic mb-8">Trải nghiệm gội đầu thảo mộc bí truyền từ vùng núi phía Bắc.</p>
                  <Link href="/services" className="text-brand-gold font-bold uppercase text-xs flex items-center group">
                    Book Now <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Services Grid */}
      <section className="py-40 bg-brand-black text-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-32 border-b border-white/10 pb-12">
            <h2 className="text-6xl md:text-9xl font-serif font-black tracking-tighter">OFFERS.</h2>
            <p className="text-zinc-500 uppercase tracking-[0.3em] text-xs font-bold mt-4 md:mt-0">Selection of Excellence</p>
          </div>

          <div className="space-y-1">
            {FEATURED_SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="group border-b border-white/5 py-16 flex flex-col md:flex-row md:items-center justify-between hover:bg-white/5 transition-colors px-8"
              >
                <div className="flex items-center mb-8 md:mb-0">
                  <span className="text-zinc-800 text-6xl font-serif font-bold mr-12 group-hover:text-brand-gold transition-colors">0{idx + 1}</span>
                  <div>
                    <h4 className="text-4xl md:text-6xl font-serif font-bold mb-2">{service.title}</h4>
                    <p className="text-zinc-500 font-light italic">{service.description}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between md:justify-end md:space-x-20">
                  <span className="text-2xl font-serif font-bold">{service.price}</span>
                  <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-brand-gold group-hover:border-brand-gold transition-all duration-500 rotate-45 group-hover:rotate-0">
                    <ArrowRight className="w-6 h-6 text-white group-hover:text-brand-black" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer-like CTA */}
      <section className="h-[80vh] flex items-center justify-center bg-brand-cream relative">
        <div className="text-center relative z-10 px-6">
          <h2 className="text-[12vw] font-serif font-black text-brand-black uppercase leading-[0.8] mb-12">
            START <br /> YOUR <br /> <span className="gold-text-gradient">GLOW.</span>
          </h2>
          <Button size="lg" className="px-20 py-10 text-2xl rounded-full bg-brand-black text-white hover:bg-brand-gold hover:text-brand-black transition-all">
            <Link href="/booking">Book Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
