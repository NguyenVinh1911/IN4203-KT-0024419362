import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { HOMESTAYS } from '../data/homestays';
import type { Booking, BookingStatus } from '../types';

interface CreateBookingInput {
  homestay: Booking['homestay'];
  name: string;
  phone: string;
  hasBreakfast: boolean;
  promoCode?: string;
  discountAmount: number;
  finalPrice: number;
}

interface BookingsContextValue {
  bookings: Booking[];
  add: (input: CreateBookingInput) => Booking;
  updateStatus: (id: string, status: BookingStatus) => void;
}

// Seed one sample booking so users can immediately try checking status
const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'HS1001',
    homestay: HOMESTAYS[0],
    name: 'Nguyễn Văn Mẫu',
    phone: '0901234567',
    hasBreakfast: true,
    promoCode: 'SV10',
    discountAmount: 35000,
    finalPrice: 315000,
    status: 'confirmed',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
];

const BookingsContext = createContext<BookingsContextValue | null>(null);

export function BookingsProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);

  function add(input: CreateBookingInput): Booking {
    const nextNumber = 1001 + bookings.length;
    const newBooking: Booking = {
      ...input,
      id: `HS${nextNumber}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  }

  function updateStatus(id: string, status: BookingStatus) {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  }

  return (
    <BookingsContext.Provider value={{ bookings, add, updateStatus }}>
      {children}
    </BookingsContext.Provider>
  );
}

export function useBookings() {
  const value = useContext(BookingsContext);
  if (!value) throw new Error('useBookings must be used inside <BookingsProvider>');
  return value;
}
