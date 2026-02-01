import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminGuard } from "@/components/admin/AdminGuard";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <AdminGuard>
            <div className="min-h-screen bg-zinc-50 flex">
                <AdminSidebar />
                <main className="flex-1 ml-64 p-8 overflow-y-auto">
                    {children}
                </main>
            </div>
        </AdminGuard>
    );
}
