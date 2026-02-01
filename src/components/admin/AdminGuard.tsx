"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export function AdminGuard({ children }: { children: React.ReactNode }) {
    // Mock Auth: In real app, check cookie/session
    // For now, we assume if they are on /admin, they are "authorized" 
    // but usually we'd have a login page.
    const [authorized, setAuthorized] = useState(true);
    const router = useRouter();

    if (!authorized) {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-zinc-900">
                <div className="text-center space-y-4">
                    <Lock className="w-12 h-12 text-zinc-500 mx-auto" />
                    <h1 className="text-white text-xl">Đang tải...</h1>
                </div>
            </div>
        );
    }

    return <>{children}</>;
}
