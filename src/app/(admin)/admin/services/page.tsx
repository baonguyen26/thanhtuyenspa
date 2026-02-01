import { getServices } from "@/actions/services";
import { ServiceTable } from "@/components/admin/ServiceTable";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";

export default async function ServicesPage() {
    const { data: services, success } = await getServices();

    if (!success || !services) {
        return (
            <div className="p-8 text-center text-red-500">
                Không thể tải dữ liệu dịch vụ.
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-zinc-900">
                        Quản lý dịch vụ
                    </h1>
                    <p className="text-zinc-500 mt-1">
                        Danh sách tất cả các dịch vụ đang hoạt động
                    </p>
                </div>
                <Button asChild className="bg-rose-500 hover:bg-rose-600 text-white">
                    <Link href="/admin/services/new">
                        <Plus className="mr-2 h-4 w-4" />
                        Thêm dịch vụ
                    </Link>
                </Button>
            </div>

            <ServiceTable services={services} />
        </div>
    );
}
