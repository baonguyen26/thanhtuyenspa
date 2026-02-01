"use client";

import { useBookingStore } from "@/lib/store/booking-store";
import { User, Phone, MessageSquare, Mail } from "lucide-react";
import { Input } from "@/components/ui/input"; // Assuming shadcn Input exists or use standard
import { Textarea } from "@/components/ui/textarea";

export function CustomerForm() {
    const { customerInfo, setCustomerInfo } = useBookingStore();

    return (
        <div className="w-full max-w-2xl mx-auto animate-fade-in-up">
            <h2 className="text-3xl font-serif font-black text-brand-black text-center mb-12">
                Thông Tin Của Bạn
            </h2>

            <div className="space-y-6 bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-zinc-100">
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                        <User size={14} className="text-brand-gold" />
                        Họ và Tên
                    </label>
                    <input
                        type="text"
                        value={customerInfo.name}
                        onChange={(e) => setCustomerInfo({ name: e.target.value })}
                        placeholder="Nguyễn Văn A"
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-brand-gold/50 focus:border-brand-gold transition-all"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                            <Phone size={14} className="text-brand-gold" />
                            Số Điện Thoại
                        </label>
                        <input
                            type="tel"
                            value={customerInfo.phone}
                            onChange={(e) => setCustomerInfo({ phone: e.target.value })}
                            placeholder="09xx xxx xxx"
                            className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-brand-gold/50 focus:border-brand-gold transition-all"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                            <Mail size={14} className="text-brand-gold" />
                            Email (Tùy chọn)
                        </label>
                        <input
                            type="email"
                            value={customerInfo.email}
                            onChange={(e) => setCustomerInfo({ email: e.target.value })}
                            placeholder="example@mail.com"
                            className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-brand-gold/50 focus:border-brand-gold transition-all"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                        <MessageSquare size={14} className="text-brand-gold" />
                        Ghi Chú
                    </label>
                    <textarea
                        value={customerInfo.notes}
                        onChange={(e) => setCustomerInfo({ notes: e.target.value })}
                        placeholder="Bạn có yêu cầu đặc biệt nào không?"
                        rows={4}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-brand-gold/50 focus:border-brand-gold transition-all resize-none"
                    />
                </div>
            </div>
        </div>
    );
}
