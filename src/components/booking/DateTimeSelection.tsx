"use client";

import { useBookingStore } from "@/lib/store/booking-store";
import { format, addDays, startOfToday } from "date-fns";
import { vi } from "date-fns/locale";
import { Calendar, Clock } from "lucide-react";

export function DateTimeSelection() {
    const { selectedDate, selectedTime, selectDate, selectTime } = useBookingStore();

    // Generate next 14 days
    const today = startOfToday();
    const days = [...Array(14)].map((_, i) => addDays(today, i));

    // Time slots (Mock)
    const timeSlots = [
        "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
        "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
        "16:00", "16:30", "17:00", "17:30", "18:00", "18:30"
    ];

    return (
        <div className="w-full max-w-4xl mx-auto space-y-12 animate-fade-in-up">
            <h2 className="text-3xl font-serif font-black text-brand-black text-center">
                Chọn Thời Gian
            </h2>

            {/* Date Selection - Horizontal Scroll */}
            <div className="space-y-4">
                <div className="flex items-center space-x-2 text-brand-gold font-bold uppercase tracking-widest text-xs px-2">
                    <Calendar size={14} />
                    <span>Ngày</span>
                </div>
                <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar snap-x">
                    {days.map((date) => {
                        const isSelected = selectedDate?.toDateString() === date.toDateString();
                        return (
                            <button
                                key={date.toISOString()}
                                onClick={() => selectDate(date)}
                                className={`
                                    flex-shrink-0 w-24 h-28 rounded-2xl flex flex-col items-center justify-center
                                    border transition-all duration-300 snap-start
                                    ${isSelected
                                        ? "bg-brand-gold text-brand-black border-brand-gold shadow-xl scale-105"
                                        : "bg-white border-zinc-200 text-zinc-400 hover:border-brand-gold/50 hover:text-brand-black"}
                                `}
                            >
                                <span className="text-xs font-bold uppercase tracking-widest mb-1">
                                    {format(date, "EEE", { locale: vi })}
                                </span>
                                <span className={`text-3xl font-serif font-bold ${isSelected ? "text-brand-black" : "text-brand-black"}`}>
                                    {format(date, "d")}
                                </span>
                                <span className="text-[10px] mt-1 opacity-60">
                                    {format(date, "MMM", { locale: vi })}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Time Selection - Grid */}
            <div className={`space-y-4 transition-opacity duration-500 ${!selectedDate ? "opacity-30 pointer-events-none filter blur-sm" : "opacity-100"}`}>
                <div className="flex items-center space-x-2 text-brand-gold font-bold uppercase tracking-widest text-xs px-2">
                    <Clock size={14} />
                    <span>Giờ</span>
                </div>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                    {timeSlots.map((time) => {
                        const isSelected = selectedTime === time;
                        return (
                            <button
                                key={time}
                                onClick={() => selectTime(time)}
                                className={`
                                    py-3 rounded-xl text-sm font-bold transition-all duration-200
                                    ${isSelected
                                        ? "bg-brand-black text-brand-gold shadow-lg scale-105 ring-2 ring-brand-gold ring-offset-2"
                                        : "bg-zinc-50 text-brand-black hover:bg-brand-gold/10 hover:text-brand-gold"}
                                `}
                            >
                                {time}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
