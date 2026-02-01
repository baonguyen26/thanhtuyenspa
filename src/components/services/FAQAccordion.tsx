"use client";

import { FAQ } from "@/lib/data/services";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

export function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <div className="space-y-4">
            {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                    <div key={idx} className="border-b border-zinc-100 last:border-none pb-4">
                        <button
                            onClick={() => setOpenIndex(isOpen ? null : idx)}
                            className="w-full flex justify-between items-center py-4 text-left group"
                        >
                            <span className={`text-lg font-serif font-bold transition-colors ${isOpen ? "text-brand-gold" : "text-brand-black group-hover:text-brand-gold"}`}>
                                {faq.question}
                            </span>
                            <div className={`p-2 rounded-full transition-colors ${isOpen ? "bg-brand-gold text-white" : "bg-zinc-100 text-zinc-400 group-hover:bg-brand-gold/10 group-hover:text-brand-gold"}`}>
                                {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                            </div>
                        </button>
                        <AnimatePresence>
                            {isOpen && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="overflow-hidden"
                                >
                                    <p className="pb-6 text-zinc-500 font-light leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                );
            })}
        </div>
    );
}
