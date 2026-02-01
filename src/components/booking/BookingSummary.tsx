"use client";

import { useBookingStore } from "@/lib/store/booking-store";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { Check, Calendar, Clock, User, Scissors } from "lucide-react";
import Image from "next/image";

export function BookingSummary() {
    const { selectedService, selectedDate, selectedTime, customerInfo } = useBookingStore();

    if (!selectedService) return null;

    return (
        <div className="w-full max-w-xl mx-auto animate-fade-in-up">
            <h2 className="text-3xl font-serif font-black text-brand-black text-center mb-12">
                Xác Nhận Đặt Lịch
            </h2>

            <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-zinc-100 relative">
                {/* Decorative Topper */}
                <div className="h-2 w-full bg-brand-gold" />

                <div className="p-8 md:p-10 space-y-8">
                    {/* Service Info */}
                    <div className="flex items-start space-x-6">
                        <div className="relative w-24 h-24 rounded-2xl overflow-hidden shadow-md flex-shrink-0">
                            <Image
                                src={selectedService.image || ""}
                                alt={selectedService.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <span className="text-brand-gold text-[10px] font-bold uppercase tracking-widest mb-1 block">
                                Dịch vụ
                            </span>
                            <h3 className="text-xl font-serif font-bold text-brand-black mb-2">
                                {selectedService.title}
                            </h3>
                            <div className="flex items-center space-x-4 text-sm text-zinc-500">
                                <span className="flex items-center"><Clock size={14} className="mr-1" /> {selectedService.duration}</span>
                                <span className="font-bold text-brand-black">{selectedService.price}</span>
                            </div>
                        </div>
                    </div>

                    <div className="h-[1px] w-full bg-zinc-100" />

                    {/* Date & Time */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-zinc-50 p-4 rounded-2xl border border-zinc-100">
                            <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">
                                <Calendar size={14} /> Ngày
                            </span>
                            <p className="font-bold text-lg text-brand-black capitalize">
                                {selectedDate ? format(selectedDate, "EEEE, dd MMM", { locale: vi }) : "Chưa chọn"}
                            </p>
                        </div>
                        <div className="bg-zinc-50 p-4 rounded-2xl border border-zinc-100">
                            <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">
                                <Clock size={14} /> Giờ
                            </span>
                            <p className="font-bold text-lg text-brand-black">
                                {selectedTime || "Chưa chọn"}
                            </p>
                        </div>
                    </div>

                    {/* Customer */}
                    <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                        <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">
                            <User size={14} /> Khách Hàng
                        </span>
                        <p className="font-bold text-lg text-brand-black mb-1">{customerInfo.name || "Chưa nhập tên"}</p>
                        <p className="text-zinc-500">{customerInfo.phone || "Chưa nhập SĐT"}</p>
                        {customerInfo.notes && (
                            <p className="text-xs text-zinc-400 mt-4 pt-4 border-t border-zinc-200 italic">
                                "{customerInfo.notes}"
                            </p>
                        )}
                    </div>
                </div>

                {/* Visual Ticket Cutout Effect (CSS Hacking) */}
                <div className="relative h-6 bg-zinc-50 border-t border-dashed border-zinc-300">
                    <div className="absolute -left-3 -top-3 w-6 h-6 bg-brand-white rounded-full" />
                    <div className="absolute -right-3 -top-3 w-6 h-6 bg-brand-white rounded-full" />
                </div>

                <div className="bg-zinc-50 p-8 flex justify-center">
                    <button
                        onClick={() => alert("Gửi yêu cầu đặt lịch thành công!")}
                        className="w-full py-4 rounded-xl bg-brand-black text-white font-bold uppercase tracking-widest hover:bg-brand-gold hover:text-brand-black transition-all shadow-xl flex items-center justify-center gap-2"
                    >
                        <span>Xác Nhận Đặt Lịch</span>
                        <Check size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}
