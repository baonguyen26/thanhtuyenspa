"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Calendar, Clock, User, Phone, ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SERVICE_CATEGORIES, FEATURED_SERVICES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const STEPS = ["Chọn dịch vụ", "Ngày & Giờ", "Thông tin khách hàng"];

// Extended services for booking
const BOOKING_SERVICES = [
    ...FEATURED_SERVICES,
    { id: "4", title: "Chăm sóc da mụn", price: "450.000đ", category: "skin-care" },
    { id: "5", title: "Nails Gel", price: "150.000đ", category: "nails" },
    { id: "6", title: "Massage Cổ Vai Gáy", price: "250.000đ", category: "massage" },
];

export default function BookingPage() {
    const [currentStep, setCurrentStep] = useState(0);
    const [isSuccess, setIsSuccess] = useState(false);

    const [bookingData, setBookingData] = useState({
        serviceId: "",
        date: "",
        time: "",
        name: "",
        phone: "",
        note: "",
    });

    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, STEPS.length - 1));
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

    const handleBooking = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate booking submission
        setIsSuccess(true);
    };

    const selectedService = BOOKING_SERVICES.find(s => s.id === bookingData.serviceId);

    if (isSuccess) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md w-full glass-card p-10 rounded-[2rem] text-center"
                >
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Check size={40} />
                    </div>
                    <h2 className="text-3xl font-serif font-bold text-brand-black mb-4">Đã đặt lịch thành công!</h2>
                    <p className="text-zinc-500 mb-8">
                        Cảm ơn {bookingData.name} đã tin tưởng Thanh Tuyền. Chúng tôi sẽ liên hệ sớm để xác nhận lịch hẹn của bạn.
                    </p>
                    <Button size="lg" className="w-full" onClick={() => window.location.href = "/"}>
                        Về trang chủ
                    </Button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-6 py-12 pt-24">
            {/* Progress Bar */}
            <div className="mb-12">
                <div className="flex justify-between mb-4">
                    {STEPS.map((step, idx) => (
                        <div
                            key={step}
                            className={cn(
                                "text-xs uppercase tracking-widest font-bold transition-colors",
                                idx <= currentStep ? "text-brand-gold" : "text-zinc-300"
                            )}
                        >
                            Bước {idx + 1}
                        </div>
                    ))}
                </div>
                <div className="h-1 bg-zinc-100 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-brand-gold"
                        animate={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
                    />
                </div>
            </div>

            <div className="glass-card rounded-[2rem] p-8 md:p-12 shadow-xl border border-brand-gold/10">
                <AnimatePresence mode="wait">
                    {currentStep === 0 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div className="text-center">
                                <Sparkles size={32} className="text-brand-gold mx-auto mb-4" />
                                <h2 className="text-3xl font-serif font-bold text-brand-black mb-2">Chọn dịch vụ</h2>
                                <p className="text-zinc-500">Hãy chọn liệu trình bạn muốn trải nghiệm ngày hôm nay.</p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {BOOKING_SERVICES.map((service) => (
                                    <button
                                        key={service.id}
                                        onClick={() => {
                                            setBookingData({ ...bookingData, serviceId: service.id });
                                            nextStep();
                                        }}
                                        className={cn(
                                            "p-6 text-left rounded-2xl border-2 transition-all group",
                                            bookingData.serviceId === service.id
                                                ? "border-brand-gold bg-brand-gold/5"
                                                : "border-zinc-100 hover:border-brand-gold/50"
                                        )}
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-xs text-brand-gold font-bold uppercase tracking-wider">
                                                {SERVICE_CATEGORIES.find(c => c.id === service.category)?.name}
                                            </span>
                                            <div className={cn(
                                                "w-5 h-5 rounded-full border flex items-center justify-center transition-colors",
                                                bookingData.serviceId === service.id ? "bg-brand-gold border-brand-gold text-white" : "border-zinc-200"
                                            )}>
                                                {bookingData.serviceId === service.id && <Check size={12} />}
                                            </div>
                                        </div>
                                        <div className="text-lg font-bold text-brand-black group-hover:text-brand-gold transition-colors">
                                            {service.title}
                                        </div>
                                        <div className="text-zinc-500 font-bold">{service.price}</div>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {currentStep === 1 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div className="text-center">
                                <Calendar size={32} className="text-brand-gold mx-auto mb-4" />
                                <h2 className="text-3xl font-serif font-bold text-brand-black mb-2">Chọn thời gian</h2>
                                <p className="text-zinc-500">Chúng tôi phục vụ từ 09:00 đến 20:00 hàng ngày.</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <label className="block text-sm font-bold text-brand-black mb-4 uppercase tracking-widest">Chọn ngày</label>
                                    <input
                                        type="date"
                                        className="w-full p-4 rounded-xl border-2 border-zinc-100 focus:border-brand-gold outline-none transition-all"
                                        value={bookingData.date}
                                        onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-brand-black mb-4 uppercase tracking-widest">Chọn giờ</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {["09:00", "10:30", "13:00", "14:30", "16:00", "17:30", "19:00"].map(t => (
                                            <button
                                                key={t}
                                                onClick={() => setBookingData({ ...bookingData, time: t })}
                                                className={cn(
                                                    "py-3 rounded-lg border text-sm font-medium transition-all text-center",
                                                    bookingData.time === t
                                                        ? "bg-brand-black text-white border-brand-black"
                                                        : "border-zinc-100 hover:border-brand-gold text-zinc-600"
                                                )}
                                            >
                                                {t}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between pt-8 border-t border-zinc-50">
                                <Button variant="outline" onClick={prevStep}>
                                    <ArrowLeft className="mr-2 w-4 h-4" /> Quay lại
                                </Button>
                                <Button
                                    disabled={!bookingData.date || !bookingData.time}
                                    onClick={nextStep}
                                >
                                    Tiếp theo <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            </div>
                        </motion.div>
                    )}

                    {currentStep === 2 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div className="text-center">
                                <User size={32} className="text-brand-gold mx-auto mb-4" />
                                <h2 className="text-3xl font-serif font-bold text-brand-black mb-2">Thông tin liên hệ</h2>
                                <p className="text-zinc-500">Sắp hoàn tất rồi! Hãy để lại thông tin để chúng tôi phục vụ bạn tốt hơn.</p>
                            </div>

                            {/* Summary */}
                            <div className="p-6 bg-brand-cream rounded-2xl flex items-center justify-between">
                                <div>
                                    <div className="text-sm font-bold text-brand-gold uppercase tracking-wider mb-1">Dịch vụ đã chọn</div>
                                    <div className="font-bold text-brand-black">{selectedService?.title}</div>
                                    <div className="text-sm text-zinc-500">{bookingData.date} lúc {bookingData.time}</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-xl font-bold text-brand-black">{selectedService?.price}</div>
                                </div>
                            </div>

                            <form onSubmit={handleBooking} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold text-brand-black mb-2 uppercase tracking-widest">Họ và tên *</label>
                                    <input
                                        required
                                        placeholder="Nguyễn Văn A"
                                        className="w-full p-4 rounded-xl border-2 border-zinc-100 focus:border-brand-gold outline-none transition-all"
                                        value={bookingData.name}
                                        onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-brand-black mb-2 uppercase tracking-widest">Số điện thoại *</label>
                                    <input
                                        required
                                        type="tel"
                                        placeholder="09xxx"
                                        className="w-full p-4 rounded-xl border-2 border-zinc-100 focus:border-brand-gold outline-none transition-all"
                                        value={bookingData.phone}
                                        onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-brand-black mb-2 uppercase tracking-widest">Ghi chú (nếu có)</label>
                                    <textarea
                                        placeholder="Viết yêu cầu đặc biệt của bạn tại đây..."
                                        rows={3}
                                        className="w-full p-4 rounded-xl border-2 border-zinc-100 focus:border-brand-gold outline-none transition-all"
                                        value={bookingData.note}
                                        onChange={(e) => setBookingData({ ...bookingData, note: e.target.value })}
                                    ></textarea>
                                </div>

                                <div className="flex justify-between pt-8 border-t border-zinc-50">
                                    <Button variant="outline" type="button" onClick={prevStep}>
                                        <ArrowLeft className="mr-2 w-4 h-4" /> Quay lại
                                    </Button>
                                    <Button type="submit">
                                        Xác nhận đặt lịch <Check className="ml-2 w-4 h-4" />
                                    </Button>
                                </div>
                            </form>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
