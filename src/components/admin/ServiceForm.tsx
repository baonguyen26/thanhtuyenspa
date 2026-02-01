"use client";

import { createService, updateService } from "@/actions/services";
import { Button } from "@/components/ui/button";
import { FileUpload } from "@/components/ui/file-upload";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ServiceSchema, ServiceValues } from "@/lib/schemas/service";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Service } from "@prisma/client";
import { Loader2 } from "lucide-react";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface ServiceFormProps {
    initialData?: Service | null;
}

export const ServiceForm = ({ initialData }: ServiceFormProps) => {
    const [isPending, startTransition] = useTransition();

    const form = useForm<ServiceValues>({
        resolver: zodResolver(ServiceSchema),
        defaultValues: initialData || {
            name: "",
            description: "",
            price: 0,
            duration: 60,
            image: "",
            category: "",
        },
    });

    const onSubmit = (values: ServiceValues) => {
        startTransition(async () => {
            try {
                if (initialData) {
                    await updateService(initialData.id, values);
                    toast.success("Cập nhật dịch vụ thành công");
                } else {
                    await createService(values);
                    toast.success("Tạo dịch vụ thành công");
                }
            } catch (error) {
                toast.error("Đã có lỗi xảy ra");
            }
        });
    };

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 max-w-2xl">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    {/* Left Column: Basic Info */}
                    <div className="space-y-6">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Tên dịch vụ</FormLabel>
                                    <FormControl>
                                        <Input disabled={isPending} placeholder="Ví dụ: Gội đầu dưỡng sinh" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="price"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Giá (VNĐ)</FormLabel>
                                        <FormControl>
                                            <Input type="number" disabled={isPending} {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="duration"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Thời lượng (phút)</FormLabel>
                                        <FormControl>
                                            <Input type="number" disabled={isPending} {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="category"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Danh mục</FormLabel>
                                    <FormControl>
                                        <Input disabled={isPending} placeholder="Ví dụ: Chăm sóc da" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Mô tả</FormLabel>
                                    <FormControl>
                                        <Textarea disabled={isPending} rows={5} placeholder="Mô tả chi tiết về dịch vụ..." {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    {/* Right Column: Media */}
                    <div className="space-y-6">
                        <FormField
                            control={form.control}
                            name="image"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Hình ảnh</FormLabel>
                                    <FormControl>
                                        <FileUpload
                                            apiEndpoint="imageUploader"
                                            value={field.value ?? ""} // Ensure undefined is treated as empty string
                                            onChange={field.onChange}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>

                <Button disabled={isPending} type="submit" className="w-full md:w-auto">
                    {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {initialData ? "Lưu thay đổi" : "Tạo dịch vụ"}
                </Button>
            </form>
        </Form>
    );
};
