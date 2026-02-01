import { ServiceForm } from "@/components/admin/ServiceForm";
import Link from "next/link";

export default function NewServicePage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center gap-2 text-sm text-zinc-500 mb-6">
                <Link href="/admin/services" className="hover:text-rose-500 transition-colors">
                    Dịch vụ
                </Link>
                <span>/</span>
                <span className="text-zinc-900 font-medium">Tạo mới</span>
            </div>

            <div>
                <h1 className="text-3xl font-serif font-bold text-zinc-900 mb-2">
                    Thêm dịch vụ mới
                </h1>
                <p className="text-zinc-500">
                    Điền thông tin chi tiết để tạo dịch vụ mới cho Spa
                </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
                <ServiceForm />
            </div>
        </div>
    );
}
