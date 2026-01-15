"use client";

import { useState } from "react";
import {
    Search,
    MoreVertical,
    CheckCircle2,
    XCircle,
    Clock,
    Filter
} from "lucide-react";
import { cn } from "@/lib/utils";

const INITIAL_APPOINTMENTS = [
    { id: "APT-001", customer: "Nguyễn Thúy Vy", service: "Gội đầu dưỡng sinh", phone: "0901234567", date: "15/01/2026", time: "14:30", status: "Chờ xác nhận", price: "199.000đ" },
    { id: "APT-002", customer: "Lê Minh Tâm", service: "Massage Body Đá Nóng", phone: "0912345678", date: "15/01/2026", time: "16:00", status: "Đã xác nhận", price: "350.000đ" },
    { id: "APT-003", customer: "Trần Hoàng Anh", service: "Chăm sóc da", phone: "0934567890", date: "15/01/2026", time: "17:30", status: "Đã xong", price: "499.000đ" },
    { id: "APT-004", customer: "Phạm Hồng Nhung", service: "Nails Gel", phone: "0945678901", date: "16/01/2026", time: "09:00", status: "Đã hủy", price: "150.000đ" },
];

export default function AppointmentsPage() {
    const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
    const [searchTerm, setSearchTerm] = useState("");

    const filteredAppointments = appointments.filter(apt =>
        apt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusStyle = (status: string) => {
        switch (status) {
            case "Đã xác nhận": return "text-blue-600 bg-blue-50";
            case "Chờ xác nhận": return "text-orange-600 bg-orange-50";
            case "Đã xong": return "text-green-600 bg-green-50";
            case "Đã hủy": return "text-red-600 bg-red-50";
            default: return "text-zinc-600 bg-zinc-50";
        }
    };

    const updateStatus = (id: string, newStatus: string) => {
        setAppointments(prev => prev.map(apt =>
            apt.id === id ? { ...apt, status: newStatus } : apt
        ));
    };

    return (
        <div className="space-y-6">
            {/* Filters & Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
                <div className="relative flex-grow max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Tìm theo tên khách hàng hoặc mã lịch hẹn..."
                        className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-zinc-50 focus:border-brand-gold outline-none transition-all text-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center space-x-3">
                    <button className="flex items-center px-4 py-3 rounded-xl border border-zinc-200 text-sm font-medium text-zinc-600 hover:bg-zinc-50 transition-colors">
                        <Filter className="w-4 h-4 mr-2" />
                        Bộ lọc
                    </button>
                    <button className="px-6 py-3 rounded-xl bg-brand-gold text-white text-sm font-bold hover:bg-brand-gold-light transition-colors">
                        Tạo lịch hẹn mới
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-[2rem] border border-zinc-100 shadow-sm overflow-hidden overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-zinc-50 border-b border-zinc-100 text-xs font-bold text-zinc-500 uppercase tracking-widest">
                            <th className="px-8 py-5">Mã Lịch Hẹn</th>
                            <th className="px-8 py-5">Khách Hàng</th>
                            <th className="px-8 py-5">Dịch Vụ</th>
                            <th className="px-8 py-5">Thời Gian</th>
                            <th className="px-8 py-5">Trạng Thái</th>
                            <th className="px-8 py-5 text-right">Giá Tiền</th>
                            <th className="px-8 py-5"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-50">
                        {filteredAppointments.map((apt) => (
                            <tr key={apt.id} className="hover:bg-zinc-50/50 transition-colors group">
                                <td className="px-8 py-6 font-mono text-xs text-zinc-400">{apt.id}</td>
                                <td className="px-8 py-6">
                                    <div className="font-bold text-brand-black">{apt.customer}</div>
                                    <div className="text-xs text-zinc-500">{apt.phone}</div>
                                </td>
                                <td className="px-8 py-6">
                                    <span className="text-sm text-zinc-600">{apt.service}</span>
                                </td>
                                <td className="px-8 py-6">
                                    <div className="text-sm font-bold text-brand-black">{apt.time}</div>
                                    <div className="text-xs text-zinc-500">{apt.date}</div>
                                </td>
                                <td className="px-8 py-6">
                                    <span className={cn(
                                        "text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full inline-flex items-center",
                                        getStatusStyle(apt.status)
                                    )}>
                                        {apt.status === "Đã xong" && <CheckCircle2 className="w-3 h-3 mr-1" />}
                                        {apt.status === "Đã hủy" && <XCircle className="w-3 h-3 mr-1" />}
                                        {apt.status === "Chờ xác nhận" && <Clock className="w-3 h-3 mr-1" />}
                                        {apt.status}
                                    </span>
                                </td>
                                <td className="px-8 py-6 text-right">
                                    <span className="font-bold text-brand-black">{apt.price}</span>
                                </td>
                                <td className="px-8 py-6 text-right relative">
                                    <button className="p-2 hover:bg-zinc-100 rounded-lg transition-colors">
                                        <MoreVertical className="w-5 h-5 text-zinc-400" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredAppointments.length === 0 && (
                    <div className="p-20 text-center text-zinc-400">
                        Không tìm thấy lịch hẹn nào phù hợp.
                    </div>
                )}
            </div>
        </div>
    );
}
