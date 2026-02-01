"use client";

import { ServiceStep } from "@/lib/data/services";
import { motion } from "framer-motion";

export function ProcessTimeline({ steps }: { steps: ServiceStep[] }) {
    return (
        <div className="relative border-l border-zinc-200 ml-6 md:ml-12 space-y-12">
            {steps.map((step, idx) => (
                <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative pl-8 md:pl-12"
                >
                    {/* Circle Indicator */}
                    <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-brand-gold ring-4 ring-white" />

                    <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                        <h4 className="text-xl font-bold font-serif text-brand-black">{step.title}</h4>
                        <span className="text-xs font-bold text-brand-gold uppercase tracking-widest bg-brand-gold/10 px-3 py-1 rounded-full w-fit mt-2 md:mt-0">
                            {step.duration}
                        </span>
                    </div>
                    <p className="text-zinc-600 font-light leading-relaxed max-w-xl">
                        {step.description}
                    </p>
                </motion.div>
            ))}
        </div>
    );
}
