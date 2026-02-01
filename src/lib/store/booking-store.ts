import { create } from 'zustand';

export type Service = {
    id: string;
    title: string;
    price: string;
    duration: string;
    category: string;
    image?: string;
    description?: string;
};

type BookingState = {
    currentStep: number;
    selectedService: Service | null;
    selectedDate: Date | null;
    selectedTime: string | null;
    customerInfo: {
        name: string;
        phone: string;
        email: string; // Optional
        notes: string;
    };

    // Actions
    setStep: (step: number) => void;
    selectService: (service: Service) => void;
    selectDate: (date: Date) => void;
    selectTime: (time: string) => void;
    setCustomerInfo: (info: Partial<BookingState['customerInfo']>) => void;
    resetBooking: () => void;
    // Admin Actions
    submitBooking: () => void;
    confirmedBookings: Array<Service & { date: Date; time: string; customer: any; status: 'pending' | 'confirmed' | 'done' }>;
    updateBookingStatus: (index: number, status: 'pending' | 'confirmed' | 'done') => void;
};

export const useBookingStore = create<BookingState>((set, get) => ({
    currentStep: 1,
    selectedService: null,
    selectedDate: null,
    selectedTime: null,
    customerInfo: {
        name: '',
        phone: '',
        email: '',
        notes: '',
    },
    confirmedBookings: [], // Should initialize from localStorage in a real app or Next.js effect

    setStep: (step) => set({ currentStep: step }),
    selectService: (service) => set({ selectedService: service, currentStep: 2 }),
    selectDate: (date) => set({ selectedDate: date }),
    selectTime: (time) => set({ selectedTime: time }),
    setCustomerInfo: (info) => set((state) => ({
        customerInfo: { ...state.customerInfo, ...info }
    })),
    resetBooking: () => set({
        currentStep: 1,
        selectedService: null,
        selectedDate: null,
        selectedTime: null,
        customerInfo: { name: '', phone: '', email: '', notes: '' },
    }),
    submitBooking: () => {
        const { selectedService, selectedDate, selectedTime, customerInfo, confirmedBookings } = get();
        if (!selectedService || !selectedDate || !selectedTime) return;

        const newBooking = {
            ...selectedService,
            date: selectedDate,
            time: selectedTime,
            customer: customerInfo,
            status: 'pending' as const
        };

        set({
            confirmedBookings: [newBooking, ...confirmedBookings],
            currentStep: 1,
            selectedService: null,
            selectedDate: null,
            selectedTime: null,
            customerInfo: { name: '', phone: '', email: '', notes: '' },
        });
    },
    updateBookingStatus: (index, status) => {
        const bookings = [...get().confirmedBookings];
        if (bookings[index]) {
            bookings[index].status = status;
            set({ confirmedBookings: bookings });
        }
    }
}));
