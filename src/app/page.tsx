"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Star, CheckCircle2, Phone, Calendar } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FEATURED_SERVICES, BRAND_TAGLINE, CONTACT_INFO } from "@/lib/constants";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=2070"
            alt="Spa Atmosphere"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-brand-gold font-serif text-xl md:text-2xl mb-4 tracking-[0.2em] uppercase">
              {BRAND_TAGLINE}
            </h2>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-8 leading-tight">
              Đánh Thức Vẻ Đẹp <br />
              <span className="gold-text-gradient">Tiềm Ẩn</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-200 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              Trải nghiệm liệu trình chăm sóc sắc đẹp và thư giãn tâm hồn tại không gian sang trọng bậc nhất.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto">
                <Link href="/booking" className="flex items-center">
                  Đặt lịch ngay <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-brand-black">
                <Link href="/services">Xem dịch vụ</Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Floating element for scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-brand-gold rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Featured Services Section */}
      <section className="py-24 px-6 bg-brand-white">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-brand-gold font-serif text-lg tracking-widest uppercase mb-4">Dịch vụ tại Thanh Tuyền</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-brand-black mb-6">Trải Nghiệm Đẳng Cấp</h3>
          <p className="text-zinc-600 max-w-2xl mx-auto">
            Chúng tôi tự hào mang đến những giải pháp chăm sóc toàn diện, từ gội đầu dưỡng sinh đến các liệu trình trẻ hóa da chuyên sâu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURED_SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl overflow-hidden group hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-brand-gold text-white px-4 py-1 rounded-full text-sm font-bold">
                  {service.price}
                </div>
              </div>
              <div className="p-8">
                <h4 className="text-xl font-serif font-bold mb-3 text-brand-black group-hover:text-brand-gold transition-colors">
                  {service.title}
                </h4>
                <p className="text-zinc-500 mb-6 font-light line-clamp-2 italic">
                  &ldquo;{service.description}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-zinc-400 flex items-center">
                    <Calendar className="w-4 h-4 mr-2" /> {service.duration}
                  </span>
                  <Link href="/booking" className="text-brand-gold font-bold flex items-center hover:translate-x-1 transition-transform">
                    Đặt chỗ <ArrowRight className="ml-1 w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button variant="outline" size="md">
            <Link href="/services">Tất cả dịch vụ</Link>
          </Button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-6 bg-brand-black text-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden aspect-[4/5] border-2 border-brand-gold/30">
              <Image
                src="https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&q=80&w=2070"
                alt="Spa Treatment"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-gold/10 rounded-full blur-3xl z-0" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-brand-gold/5 rounded-full blur-3xl z-0" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-brand-gold font-serif text-lg tracking-widest uppercase">Về Thanh Tuyền</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
              Kiến Tạo <br /> Thập Kỷ Vẻ Đẹp
            </h3>
            <p className="text-zinc-400 text-lg font-light leading-relaxed">
              Với hơn 10 năm kinh nghiệm trong ngành làm đẹp, Thanh Tuyền Spa & Beauty không chỉ là nơi bạn đến để thư giãn, mà còn là nơi giúp bạn tìm lại sự tự tin và rạng rỡ của chính mình.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "Kỹ thuật viên chuyên nghiệp",
                "Sản phẩm thảo dược cao cấp",
                "Không gian thư giãn chuẩn 5 sao",
                "Giá cả minh bạch & cạnh tranh"
              ].map((item) => (
                <div key={item} className="flex items-center space-x-3">
                  <CheckCircle2 className="text-brand-gold w-6 h-6 flex-shrink-0" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
            <div className="pt-6">
              <Button size="lg" variant="primary">
                Tìm hiểu thêm
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials or Stats (Optional but recommended) */}
      <section className="py-24 px-6 bg-brand-cream">
        <div className="max-w-7xl mx-auto text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Khách hàng hài lòng", value: "5000+" },
              { label: "Liệu trình đã thực hiện", value: "12,000+" },
              { label: "Năm kinh nghiệm", value: "10+" },
              { label: "Giải thưởng uy tín", value: "5" }
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-serif font-bold text-brand-black mb-2">{stat.value}</div>
                <div className="text-zinc-500 text-sm uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto glass-card p-12 md:p-20 rounded-[3rem] border-brand-gold/30">
          <Star className="w-12 h-12 text-brand-gold mx-auto mb-8 animate-pulse" />
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-black mb-6">
            Sẵn sàng để tỏa sáng?
          </h2>
          <p className="text-zinc-600 mb-10 text-lg">
            Đừng để bản thân chờ đợi thêm. Hãy dành cho mình những giây phút thư giãn tuyệt vời nhất tại Thanh Tuyền.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button size="lg">
              <Link href="/booking">Đặt lịch hẹn ngay</Link>
            </Button>
            <a href={`tel:${CONTACT_INFO.phone}`} className="flex items-center text-brand-black font-bold hover:text-brand-gold transition-colors">
              <Phone className="mr-2 w-5 h-5" /> {CONTACT_INFO.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
