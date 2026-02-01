"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Calendar, Settings, LogOut, Shield } from "lucide-react";

export function AdminSidebar() {
    const pathname = usePathname();

    const links = [
        { href: "/admin", label: "Tổng Quan", icon: LayoutDashboard },
        { href: "/admin/appointments", label: "Lịch Hẹn", icon: Calendar },
        { href: "/admin/settings", label: "Cài Đặt", icon: Settings },
    ];

    return (
        <aside className="w-64 bg-[#2C1810] text-zinc-300 flex flex-col h-screen fixed left-0 top-0 border-r border-[#3d2116]">
            {/* Logo Area */}
            <div className="p-8 border-b border-[#3d2116] flex items-center space-x-3">
                <Shield className="text-brand-gold" size={24} />
                <span className="font-serif font-bold text-white text-lg tracking-wide">
                    Spa Admin
                </span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-8 space-y-2">
                {links.map((link) => {
                    const isActive = pathname === link.href;
                    const Icon = link.icon;
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${isActive
                                    ? "bg-brand-gold text-brand-black font-bold shadow-lg"
                                    : "hover:bg-white/5 hover:text-white"
                                }`}
                        >
                            <Icon size={18} />
                            <span className="text-sm tracking-wide">{link.label}</span>
                        </Link>
                    )
                })}
            </nav>

            {/* User Profile */}
            <div className="p-6 border-t border-[#3d2116]">
                <button className="flex items-center space-x-3 w-full px-4 py-3 rounded-xl hover:bg-white/5 transition-colors text-left group">
                    <LogOut size={18} className="text-zinc-500 group-hover:text-red-400 decoration-slice" />
                    <span className="text-sm text-zinc-400 group-hover:text-white">Đăng Xuất</span>
                </button>
            </div>
        </aside>
    );
}
