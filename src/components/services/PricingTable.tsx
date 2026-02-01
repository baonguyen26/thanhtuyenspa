"use client";

import { PricingOption } from "@/lib/data/services";
import { Check, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { motion } from "framer-motion";

export function PricingTable({ options }: { options: PricingOption[] }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {options.map((option, idx) => (
                <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="border border-zinc-200 rounded-3xl p-8 hover:border-brand-gold/50 transition-colors bg-white shadow-sm hover:shadow-xl group"
                >
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h4 className="text-2xl font-serif font-bold text-brand-black">{option.title}</h4>
                            <div className="flex items-center text-zinc-500 text-sm mt-2">
                                <Clock size={14} className="mr-1" />
                                {option.duration}
                            </div>
                        </div>
                        <div className="text-2xl font-bold text-brand-gold">{option.price}</div>
                    </div>
                    <p className="text-zinc-600 mb-8 font-light leading-relaxed">
                        {option.description}
                    </p>
                    <Button className="w-full bg-brand-black text-white hover:bg-brand-gold hover:text-brand-black transition-all uppercase tracking-widest text-xs font-bold py-6 rounded-xl">
                        <Link href="/booking">Đặt Ngay</Link>
                    </Button>
                </motion.div>
            ))}
        </div>
    );
}
