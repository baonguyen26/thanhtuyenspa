"use client";

import { UploadDropzone } from "@/lib/uploadthing";
import { X } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";
import { Button } from "./button";

interface FileUploadProps {
    apiEndpoint: "imageUploader";
    value?: string;
    onChange: (url?: string) => void;
}

export const FileUpload = ({ apiEndpoint, value, onChange }: FileUploadProps) => {
    if (value) {
        return (
            <div className="relative h-40 w-40 overflow-hidden rounded-md border border-zinc-200">
                <Image
                    src={value}
                    alt="Upload"
                    fill
                    className="object-cover"
                />
                <Button
                    onClick={() => onChange("")}
                    className="absolute right-0 top-0 h-6 w-6 bg-rose-500 p-0 text-white shadow-sm hover:bg-rose-600 rounded-bl-md rounded-tr-none"
                    type="button"
                    variant="ghost"
                >
                    <X className="h-4 w-4" />
                </Button>
            </div>
        );
    }

    return (
        <div className="w-full bg-zinc-50 rounded-md border border-dashed border-zinc-300 hover:bg-zinc-100 transition-colors">
            <UploadDropzone
                endpoint={apiEndpoint}
                onClientUploadComplete={(res) => {
                    onChange(res?.[0].url);
                    toast.success("Tải ảnh lên thành công");
                }}
                onUploadError={(error: Error) => {
                    toast.error(`Lỗi: ${error.message}`);
                }}
                appearance={{
                    button: "bg-rose-500 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-md transition-colors",
                    container: "py-8",
                    label: "text-zinc-500 hover:text-rose-500 transition-colors",
                    allowedContent: "text-zinc-400 text-sm",
                }}
            />
        </div>
    );
};
