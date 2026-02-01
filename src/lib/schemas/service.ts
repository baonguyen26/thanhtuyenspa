import { z } from "zod";

export const ServiceSchema = z.object({
    name: z.string().min(2, "Tên dịch vụ phải có ít nhất 2 ký tự"),
    description: z.string().min(10, "Mô tả phải có ít nhất 10 ký tự"),
    price: z.coerce.number().min(0, "Giá không được nhỏ hơn 0"),
    duration: z.coerce.number().min(15, "Thời lượng tối thiểu là 15 phút"),
    image: z.string().url("Vui lòng tải lên hình ảnh hợp lệ").optional().or(z.literal("")),
    category: z.string().optional(),
});

export type ServiceValues = z.infer<typeof ServiceSchema>;
