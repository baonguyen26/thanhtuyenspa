"use client";

import { deleteService } from "@/actions/services";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import type { Service } from "@prisma/client";
import { Edit2, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useTransition } from "react";
import { toast } from "sonner";

interface ServiceTableProps {
    services: Service[];
}

export const ServiceTable = ({ services }: ServiceTableProps) => {
    const [isPending, startTransition] = useTransition();

    const handleDelete = (id: string, name: string) => {
        if (confirm(`Bạn có chắc chắn muốn xóa dịch vụ "${name}"?`)) {
            startTransition(async () => {
                const result = await deleteService(id);
                if (result.success) {
                    toast.success("Đã xóa dịch vụ");
                } else {
                    toast.error(result.error);
                }
            });
        }
    };

    const formatPrice = (price: any) => {
        return new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
        }).format(Number(price));
    };

    return (
        <div className="rounded-md border border-zinc-200 bg-white shadow-sm overflow-hidden">
            <Table>
                <TableHeader className="bg-zinc-50">
                    <TableRow>
                        <TableHead className="w-[100px]">Hình ảnh</TableHead>
                        <TableHead>Tên dịch vụ</TableHead>
                        <TableHead>Giá</TableHead>
                        <TableHead>Thời lượng</TableHead>
                        <TableHead className="text-right">Hành động</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {services.map((service) => (
                        <TableRow key={service.id}>
                            <TableCell>
                                <div className="relative h-12 w-12 overflow-hidden rounded-md bg-zinc-100">
                                    {service.image ? (
                                        <Image
                                            src={service.image}
                                            alt={service.name}
                                            fill
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center text-xs text-zinc-400">
                                            No Img
                                        </div>
                                    )}
                                </div>
                            </TableCell>
                            <TableCell className="font-medium">{service.name}</TableCell>
                            <TableCell>{formatPrice(service.price)}</TableCell>
                            <TableCell>{service.duration} phút</TableCell>
                            <TableCell className="text-right">
                                <div className="flex justify-end gap-2">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        asChild
                                        className="h-8 w-8 text-zinc-500 hover:text-blue-600 hover:bg-blue-50"
                                    >
                                        <Link href={`/admin/services/${service.id}`}>
                                            <Edit2 className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 text-zinc-500 hover:text-red-600 hover:bg-red-50"
                                        disabled={isPending}
                                        onClick={() => handleDelete(service.id, service.name)}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                    {services.length === 0 && (
                        <TableRow>
                            <TableCell colSpan={5} className="h-24 text-center text-zinc-500">
                                Chưa có dịch vụ nào. Hãy tạo mới ngay!
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    );
};
