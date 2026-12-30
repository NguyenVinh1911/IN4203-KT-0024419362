export interface Homestay {
  id: string;
  name: string;
  area: string;
  price: number; // VND per night
  lat: number;
  lng: number;
  desc: string;
}

export interface Promotion {
  homestayId: string;
  code: string;
  percent: number; // discount percentage, e.g. 10 means 10%
  title: string;
}

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled';

export interface Booking {
  id: string; // booking code shown to user, e.g. HS1001
  homestay: Homestay;
  name: string;
  phone: string;
  hasBreakfast: boolean;
  promoCode?: string;
  discountAmount: number;
  finalPrice: number;
  status: BookingStatus;
  createdAt: string; // ISO date string
}

// Screens of the app and the params each one receives
export type RootStackParamList = {
  Home: undefined;
  Detail: { homestay: Homestay };
  Booking: { homestay: Homestay };
  BookingStatus: undefined;
};
