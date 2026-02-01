import { getServiceById } from "@/actions/services";
import { ServiceForm } from "@/components/admin/ServiceForm";
import Link from "next/link";
import { notFound } from "next/navigation";

interface EditServicePageProps {
    params: Promise<{ id: string }>;
}

export default async function EditServicePage({ params }: EditServicePageProps) {
    const { id } = await params;
    const { data: service, success } = await getServiceById(id);

    if (!success || !service) {
        notFound();
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-2 text-sm text-zinc-500 mb-6">
                <Link href="/admin/services" className="hover:text-rose-500 transition-colors">
                    Dịch vụ
                </Link>
                <span>/</span>
                <span className="text-zinc-900 font-medium">Chỉnh sửa</span>
            </div>

            <div>
                <h1 className="text-3xl font-serif font-bold text-zinc-900 mb-2">
                    Chỉnh sửa dịch vụ
                </h1>
                <p className="text-zinc-500">
                    Cập nhật thông tin cho dịch vụ: <span className="font-medium text-rose-500">{service.name}</span>
                </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
                <ServiceForm initialData={service} />
            </div>
        </div>
    );
}
