"use client";

import { useBookingStore } from "@/lib/store/booking-store";
import { Users, Calendar, TrendingUp, DollarSign } from "lucide-react";
import { motion } from "framer-motion";

export default function AdminDashboardPage() {
    const { confirmedBookings } = useBookingStore();

    // Mock calculations
    const todayAppointments = confirmedBookings.filter(b => {
        const d = new Date(b.date);
        const today = new Date();
        return d.getDate() === today.getDate() && d.getMonth() === today.getMonth();
    }).length;

    const totalRevenue = confirmedBookings.reduce((acc, curr) => {
        const price = parseInt(curr.price.replace(/\D/g, ''));
        return acc + price;
    }, 0);

    const stats = [
        { label: "Lịch Hẹn Hôm Nay", value: todayAppointments.toString(), icon: Calendar, change: "+2", color: "text-blue-600", bg: "bg-blue-50" },
        { label: "Doanh Thu (Tháng)", value: `${(totalRevenue * 30).toLocaleString()}đ`, icon: DollarSign, change: "+12%", color: "text-green-600", bg: "bg-green-50" }, // Mock projection
        { label: "Khách Hàng Mới", value: "14", icon: Users, change: "+4", color: "text-purple-600", bg: "bg-purple-50" },
        { label: "Tỷ Lệ Lấp Đầy", value: "85%", icon: TrendingUp, change: "+5%", color: "text-orange-600", bg: "bg-orange-50" },
    ];

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-brand-black">Tổng Quan</h1>
                    <p className="text-zinc-500 text-sm mt-1">Chào mừng quay trở lại, Tuyền.</p>
                </div>
                <div className="text-sm text-zinc-400">
                    {new Date().toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => {
                    const Icon = stat.icon;
                    return (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 hover:shadow-md transition-shadow"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-3 rounded-xl ${stat.bg}`}>
                                    <Icon className={stat.color} size={20} />
                                </div>
                                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                                    {stat.change}
                                </span>
                            </div>
                            <h3 className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</h3>
                            <p className="text-2xl font-sans font-bold text-brand-black">{stat.value}</p>
                        </motion.div>
                    )
                })}
            </div>

            {/* Recent Activity Mockup */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-zinc-100 p-8">
                    <h3 className="font-serif font-bold text-lg mb-6">Doanh Thu 7 Ngày Qua</h3>
                    <div className="h-64 flex items-end justify-between gap-2 px-4">
                        {[40, 60, 45, 90, 75, 50, 80].map((h, i) => (
                            <div key={i} className="w-full bg-zinc-50 rounded-t-lg relative group overflow-hidden">
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${h}%` }}
                                    transition={{ duration: 1, delay: 0.2 }}
                                    className="absolute bottom-0 w-full bg-brand-gold/80 group-hover:bg-brand-gold transition-colors"
                                />
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-zinc-400 font-mono">
                        <span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span>
                    </div>
                </div>

                <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-zinc-100 p-8">
                    <h3 className="font-serif font-bold text-lg mb-6">Thông Báo</h3>
                    <div className="space-y-6">
                        {[1, 2, 3].map((_, i) => (
                            <div key={i} className="flex items-start space-x-3 pb-6 border-b border-zinc-50 last:border-none last:pb-0">
                                <div className="w-2 h-2 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                                <div>
                                    <p className="text-sm font-medium text-brand-black">Khách hàng mới đăng ký</p>
                                    <span className="text-xs text-zinc-400">2 phút trước</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
