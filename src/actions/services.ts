"use server";

import { db } from "@/lib/db";
import { ServiceSchema, ServiceValues } from "@/lib/schemas/service";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function getServices() {
    try {
        const services = await db.service.findMany({
            orderBy: { createdAt: "desc" },
        });
        return { success: true, data: services };
    } catch (error) {
        return { success: false, error: "Không thể tải danh sách dịch vụ" };
    }
}

export async function getServiceById(id: string) {
    try {
        const service = await db.service.findUnique({
            where: { id },
        });
        if (!service) return { success: false, error: "Dịch vụ không tồn tại" };
        return { success: true, data: service };
    } catch (error) {
        return { success: false, error: "Lỗi khi tải dịch vụ" };
    }
}

export async function createService(values: ServiceValues) {
    const validatedFields = ServiceSchema.safeParse(values);

    if (!validatedFields.success) {
        return { success: false, error: "Dữ liệu không hợp lệ" };
    }

    try {
        await db.service.create({
            data: validatedFields.data,
        });
    } catch (error) {
        return { success: false, error: "Không thể tạo dịch vụ" };
    }

    revalidatePath("/admin/services");
    redirect("/admin/services");
}

export async function updateService(id: string, values: ServiceValues) {
    const validatedFields = ServiceSchema.safeParse(values);

    if (!validatedFields.success) {
        return { success: false, error: "Dữ liệu không hợp lệ" };
    }

    try {
        await db.service.update({
            where: { id },
            data: validatedFields.data,
        });
    } catch (error) {
        return { success: false, error: "Không thể cập nhật dịch vụ" };
    }

    revalidatePath("/admin/services");
    revalidatePath(`/admin/services/${id}`);
    redirect("/admin/services");
}

export async function deleteService(id: string) {
    try {
        await db.service.delete({
            where: { id },
        });
        revalidatePath("/admin/services");
        return { success: true };
    } catch (error) {
        return { success: false, error: "Không thể xóa dịch vụ" };
    }
}
