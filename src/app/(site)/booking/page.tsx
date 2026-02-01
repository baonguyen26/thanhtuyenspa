"use client";

import { useBookingStore } from "@/lib/store/booking-store";
import { ServiceSelection } from "@/components/booking/ServiceSelection";
import { DateTimeSelection } from "@/components/booking/DateTimeSelection";
import { CustomerForm } from "@/components/booking/CustomerForm";
import { BookingSummary } from "@/components/booking/BookingSummary";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function BookingPage() {
    const { currentStep, setStep, selectedService, selectedDate, selectedTime, customerInfo } = useBookingStore();

    // Steps configuration
    const steps = [
        { id: 1, title: "Dịch Vụ", component: <ServiceSelection /> },
        { id: 2, title: "Thời Gian", component: <DateTimeSelection /> },
        { id: 3, title: "Thông Tin", component: <CustomerForm /> },
        { id: 4, title: "Xác Nhận", component: <BookingSummary /> },
    ];

    // Validation Logic
    const canNext = () => {
        if (currentStep === 1) return !!selectedService;
        if (currentStep === 2) return !!selectedDate && !!selectedTime;
        if (currentStep === 3) return !!customerInfo.name && !!customerInfo.phone;
        return false;
    };

    const handleNext = () => {
        if (canNext() && currentStep < steps.length) {
            setStep(currentStep + 1);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setStep(currentStep - 1);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <div className="min-h-screen bg-brand-cream pt-32 pb-20 px-6">
            {/* Wizard Progress Header */}
            <div className="max-w-4xl mx-auto mb-16">
                {/* Progress Bar */}
                <div className="relative h-1 bg-zinc-200 rounded-full mb-8">
                    <motion.div
                        className="absolute left-0 top-0 h-full bg-brand-gold rounded-full"
                        initial={{ width: "0%" }}
                        animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>

                {/* Step Labels */}
                <div className="flex justify-between relative">
                    {steps.map((step, idx) => {
                        const isActive = step.id === currentStep;
                        const isCompleted = step.id < currentStep;

                        return (
                            <div key={step.id} className="flex flex-col items-center relative z-10 w-24">
                                <motion.div
                                    animate={{
                                        backgroundColor: isActive || isCompleted ? "#C5A059" : "#ffffff",
                                        borderColor: isActive || isCompleted ? "#C5A059" : "#E4E4E7",
                                        color: isActive || isCompleted ? "#ffffff" : "#A1A1AA"
                                    }}
                                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold mb-3 transition-colors duration-300 shadow-sm`}
                                >
                                    {isCompleted ? <CheckCircle2 size={20} /> : step.id}
                                </motion.div>
                                <span className={`text-[10px] font-bold uppercase tracking-widest text-center ${isActive ? "text-brand-black" : "text-zinc-400"}`}>
                                    {step.title}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Step Content */}
            <main className="max-w-6xl mx-auto min-h-[600px]">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        {steps[currentStep - 1].component}
                    </motion.div>
                </AnimatePresence>
            </main>

            {/* Navigation Footer (Floating) */}
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/80 backdrop-blur-md border-t border-zinc-100 z-50">
                <div className="max-w-4xl mx-auto flex justify-between items-center">
                    <Button
                        variant="ghost"
                        onClick={handleBack}
                        disabled={currentStep === 1}
                        className={`text-zinc-500 hover:text-brand-black ${currentStep === 1 ? "opacity-0 pointer-events-none" : ""}`}
                    >
                        <ArrowLeft size={18} className="mr-2" /> Quay Lại
                    </Button>

                    {currentStep < 4 && (
                        <Button
                            onClick={handleNext}
                            disabled={!canNext()}
                            className={`
                                rounded-full px-8 py-6 font-bold uppercase tracking-widest transition-all
                                ${canNext()
                                    ? "bg-brand-black text-white hover:bg-brand-gold hover:text-brand-black shadow-lg hover:shadow-brand-gold/20"
                                    : "bg-zinc-100 text-zinc-400 cursor-not-allowed"}
                            `}
                        >
                            <span className="flex items-center">
                                Tiếp Tục <ArrowRight size={18} className="ml-2" />
                            </span>
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
