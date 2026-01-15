"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    CalendarCheck,
    Users,
    Settings,
    LogOut,
    ChevronRight,
    Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";
import { BRAND_NAME } from "@/lib/constants";

const SIDEBAR_LINKS = [
    { name: "Tổng quan", href: "/admin", icon: LayoutDashboard },
    { name: "Lịch hẹn", href: "/admin/appointments", icon: CalendarCheck },
    { name: "Khách hàng", href: "/admin/customers", icon: Users },
    { name: "Dịch vụ", href: "/admin/services", icon: Sparkles },
    { name: "Cài đặt", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    return (
        <div className="flex min-h-screen bg-zinc-50 font-sans">
            {/* Sidebar */}
            <aside className="fixed left-0 top-0 bottom-0 w-64 bg-brand-black text-white p-6 flex flex-col z-50">
                <div className="mb-12">
                    <Link href="/">
                        <h1 className="text-xl font-serif font-bold tracking-tighter">
                            THANH <span className="text-brand-gold">TUYỀN</span>
                        </h1>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 mt-1">Management</p>
                    </Link>
                </div>

                <nav className="flex-grow space-y-2">
                    {SIDEBAR_LINKS.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href;

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "flex items-center justify-between p-3 rounded-xl transition-all group",
                                    isActive
                                        ? "bg-brand-gold text-white"
                                        : "text-zinc-400 hover:bg-white/5 hover:text-white"
                                )}
                            >
                                <div className="flex items-center">
                                    <Icon className={cn("w-5 h-5 mr-3", isActive ? "text-white" : "group-hover:text-brand-gold")} />
                                    <span className="text-sm font-medium">{link.name}</span>
                                </div>
                                {isActive && <ChevronRight className="w-4 h-4" />}
                            </Link>
                        );
                    })}
                </nav>

                <div className="pt-6 border-t border-white/10 mt-6">
                    <button className="flex items-center text-zinc-400 hover:text-red-400 p-3 w-full transition-colors">
                        <LogOut className="w-5 h-5 mr-3" />
                        <span className="text-sm font-medium">Đăng xuất</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow ml-64 p-8">
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h2 className="text-2xl font-serif font-bold text-brand-black capitalize">
                            {SIDEBAR_LINKS.find(l => l.href === pathname)?.name || "Dashboard"}
                        </h2>
                        <p className="text-sm text-zinc-500">Quản trị hệ thống Thanh Tuyền Spa</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-full bg-brand-gold flex items-center justify-center text-white font-bold">
                            AD
                        </div>
                    </div>
                </header>

                {children}
            </main>
        </div>
    );
}
