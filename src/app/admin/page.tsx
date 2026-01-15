"use client";

import { motion } from "framer-motion";
import {
    Users,
    CalendarCheck,
    TrendingUp,
    Clock,
    ArrowUpRight
} from "lucide-react";

const STATS = [
    { label: "Lịch hẹn hôm nay", value: "12", icon: CalendarCheck, trend: "+20%", color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Khách hàng mới", value: "48", icon: Users, trend: "+12%", color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Doanh thu tháng", value: "45.2M", icon: TrendingUp, trend: "+5%", color: "text-green-600", bg: "bg-green-50" },
    { label: "Chờ xác nhận", value: "5", icon: Clock, trend: "-2", color: "text-orange-600", bg: "bg-orange-50" },
];

const UPCOMING_APPOINTMENTS = [
    { id: "1", name: "Nguyễn Thúy Vy", service: "Gội đầu dưỡng sinh", time: "14:30", status: "Chờ xác nhận" },
    { id: "2", name: "Lê Minh Tâm", service: "Massage Body Đá Nóng", time: "16:00", status: "Đã xác nhận" },
    { id: "3", name: "Trần Hoàng Anh", service: "Chăm sóc da", time: "17:30", status: "Đã xác nhận" },
];

export default function AdminDashboard() {
    return (
        <div className="space-y-10">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {STATS.map((stat, idx) => {
                    const Icon = stat.icon;
                    return (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className={cn("p-3 rounded-xl", stat.bg)}>
                                    <Icon className={cn("w-6 h-6", stat.color)} />
                                </div>
                                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full uppercase tracking-wider">
                                    {stat.trend}
                                </span>
                            </div>
                            <div className="text-3xl font-bold text-brand-black mb-1">{stat.value}</div>
                            <div className="text-sm text-zinc-500">{stat.label}</div>
                        </motion.div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Latest Appointments */}
                <div className="lg:col-span-2 bg-white rounded-[2rem] border border-zinc-100 shadow-sm overflow-hidden">
                    <div className="p-8 border-b border-zinc-50 flex justify-between items-center">
                        <h3 className="text-xl font-serif font-bold text-brand-black">Lịch hẹn mới nhất</h3>
                        <button className="text-brand-gold text-sm font-bold flex items-center hover:underline">
                            Xem tất cả <ArrowUpRight className="ml-1 w-4 h-4" />
                        </button>
                    </div>
                    <div className="divide-y divide-zinc-50">
                        {UPCOMING_APPOINTMENTS.map((apt) => (
                            <div key={apt.id} className="p-6 flex items-center justify-between hover:bg-zinc-50 transition-colors">
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 rounded-full bg-brand-cream flex items-center justify-center text-brand-gold font-bold">
                                        {apt.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="font-bold text-brand-black">{apt.name}</div>
                                        <div className="text-sm text-zinc-500">{apt.service}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm font-bold text-brand-black mb-1">{apt.time}</div>
                                    <span className={cn(
                                        "text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full",
                                        apt.status === "Đã xác nhận" ? "text-green-600 bg-green-50" : "text-orange-600 bg-orange-50"
                                    )}>
                                        {apt.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions / Tips */}
                <div className="space-y-6">
                    <div className="bg-brand-black text-white p-8 rounded-[2rem] shadow-xl relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-xl font-serif font-bold text-brand-gold mb-4">Mẹo quản lý</h3>
                            <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-light">
                                Luôn kiểm tra lịch hẹn trước 30 phút để chuẩn bị kỹ thuật viên và không gian phục vụ tốt nhất.
                            </p>
                            <button className="bg-white/10 hover:bg-white/20 text-white text-sm font-bold py-2 px-4 rounded-lg transition-colors">
                                Đọc thêm kinh nghiệm
                            </button>
                        </div>
                        <Sparkles className="absolute -bottom-10 -right-10 w-40 h-40 text-brand-gold/10 rotate-12" />
                    </div>

                    <div className="bg-white p-8 rounded-[2rem] border border-zinc-100 shadow-sm">
                        <h3 className="text-lg font-serif font-bold text-brand-black mb-6">Liên hệ hỗ trợ kĩ thuật</h3>
                        <div className="space-y-4">
                            <div className="flex items-center text-sm text-zinc-500">
                                <Clock className="w-4 h-4 mr-3 text-brand-gold" />
                                Hỗ trợ 24/7
                            </div>
                            <div className="p-4 bg-zinc-50 rounded-xl text-center">
                                <div className="text-xs text-zinc-400 uppercase tracking-widest mb-1">Hotline DEV</div>
                                <div className="font-bold text-brand-black">0987 654 321</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Helper component link to cn if needed (or imports)
import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";
