"use client";

import { useBookingStore } from "@/lib/store/booking-store";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { Check, Clock, MoreHorizontal, User, X } from "lucide-react";
import { motion } from "framer-motion";

export default function AppointmentManagerPage() {
    // In real app: persistence would load here. 
    // Since we track in-memory via zustand (and lost on refresh), 
    // we'll rely on the user using the site in the same session or add "PersistMiddleware" later.
    const { confirmedBookings, updateBookingStatus } = useBookingStore();

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-serif font-bold text-brand-black">Quản Lý Lịch Hẹn</h1>
                <div className="flex space-x-2">
                    <button className="px-4 py-2 bg-white border border-zinc-200 rounded-lg text-sm font-bold text-zinc-600 hover:bg-zinc-50">Xuất Excel</button>
                    <button className="px-4 py-2 bg-brand-black text-white rounded-lg text-sm font-bold hover:bg-brand-gold hover:text-brand-black transition-colors">+ Tạo Lịch Mới</button>
                </div>
            </div>

            {/* Drag & Drop Style Columns (Visual Only for now) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
                {/* Pending */}
                <div className="bg-zinc-100/50 p-4 rounded-2xl flex flex-col">
                    <div className="flex justify-between items-center mb-4 px-2">
                        <h3 className="font-bold text-sm text-zinc-500 uppercase tracking-wide flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-yellow-400" /> Chờ xác nhận
                        </h3>
                        <span className="bg-zinc-200 text-zinc-500 text-[10px] font-bold px-2 py-0.5 rounded-full">
                            {confirmedBookings.filter(b => b.status === "pending").length}
                        </span>
                    </div>

                    <div className="space-y-3 overflow-y-auto flex-1 pr-2 scrollbar-thin">
                        {confirmedBookings.filter(b => b.status === "pending").map((booking, idx) => (
                            <AppointmentCard key={idx} booking={booking} idx={idx} updateStatus={updateBookingStatus} indexInStore={confirmedBookings.indexOf(booking)} />
                        ))}
                        {confirmedBookings.filter(b => b.status === "pending").length === 0 && (
                            <div className="text-center py-12 text-zinc-400 text-sm italic border-2 border-dashed border-zinc-200 rounded-xl">
                                Không có lịch chờ
                            </div>
                        )}
                    </div>
                </div>

                {/* Confirmed */}
                <div className="bg-zinc-100/50 p-4 rounded-2xl flex flex-col">
                    <div className="flex justify-between items-center mb-4 px-2">
                        <h3 className="font-bold text-sm text-zinc-500 uppercase tracking-wide flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-blue-400" /> Đã xác nhận
                        </h3>
                        <span className="bg-zinc-200 text-zinc-500 text-[10px] font-bold px-2 py-0.5 rounded-full">
                            {confirmedBookings.filter(b => b.status === "confirmed").length}
                        </span>
                    </div>
                    <div className="space-y-3 overflow-y-auto flex-1 pr-2 scrollbar-thin">
                        {confirmedBookings.filter(b => b.status === "confirmed").map((booking, idx) => (
                            <AppointmentCard key={idx} booking={booking} idx={idx} updateStatus={updateBookingStatus} indexInStore={confirmedBookings.indexOf(booking)} />
                        ))}
                    </div>
                </div>

                {/* Done */}
                <div className="bg-zinc-100/50 p-4 rounded-2xl flex flex-col">
                    <div className="flex justify-between items-center mb-4 px-2">
                        <h3 className="font-bold text-sm text-zinc-500 uppercase tracking-wide flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-green-400" /> Hoàn thành
                        </h3>
                        <span className="bg-zinc-200 text-zinc-500 text-[10px] font-bold px-2 py-0.5 rounded-full">
                            {confirmedBookings.filter(b => b.status === "done").length}
                        </span>
                    </div>
                    <div className="space-y-3 overflow-y-auto flex-1 pr-2 scrollbar-thin">
                        {confirmedBookings.filter(b => b.status === "done").map((booking, idx) => (
                            <AppointmentCard key={idx} booking={booking} idx={idx} updateStatus={updateBookingStatus} indexInStore={confirmedBookings.indexOf(booking)} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function AppointmentCard({ booking, idx, updateStatus, indexInStore }: { booking: any, idx: number, updateStatus: any, indexInStore: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-4 rounded-xl shadow-sm border border-zinc-100 group relative hover:shadow-md transition-all"
        >
            <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] font-bold text-brand-gold border border-brand-gold/20 px-2 py-0.5 rounded">
                    {booking.time}
                </span>
                <button className="text-zinc-300 hover:text-zinc-600"><MoreHorizontal size={14} /></button>
            </div>

            <h4 className="font-serif font-bold text-brand-black mb-1 text-sm">{booking.title}</h4>

            <div className="flex items-center text-xs text-zinc-500 mb-3">
                <User size={12} className="mr-1" /> {booking.customer.name}
                <span className="mx-2 text-zinc-300">|</span>
                {booking.customer.phone}
            </div>

            {/* Actions */}
            <div className="flex gap-2 mt-2 pt-2 border-t border-zinc-50 opacity-0 group-hover:opacity-100 transition-opacity">
                {booking.status === 'pending' && (
                    <>
                        <button
                            onClick={() => updateStatus(indexInStore, "confirmed")}
                            className="flex-1 bg-brand-black text-white text-[10px] font-bold py-1.5 rounded hover:bg-green-600 transition-colors flex items-center justify-center gap-1"
                        >
                            <Check size={10} /> Chấp nhận
                        </button>
                        <button className="flex-1 bg-zinc-100 text-zinc-500 text-[10px] font-bold py-1.5 rounded hover:bg-red-100 hover:text-red-500 transition-colors flex items-center justify-center gap-1">
                            <X size={10} /> Hủy
                        </button>
                    </>
                )}
                {booking.status === 'confirmed' && (
                    <button
                        onClick={() => updateStatus(indexInStore, "done")}
                        className="flex-1 bg-green-50 text-green-600 text-[10px] font-bold py-1.5 rounded hover:bg-green-100 transition-colors flex items-center justify-center gap-1"
                    >
                        <Check size={10} /> Hoàn thành
                    </button>
                )}
            </div>
        </motion.div>
    )
}
