export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  location: string;
  imageUrl: string;
  description: string;
  priceRange: '€' | '€€' | '€€€';
  rating: number;
}

export interface ReservationData {
  date: string;
  time: string;
  guests: number;
  name: string;
  email: string;
  phone: string;
}

export interface BookingRecord {
  id: string;
  restaurant_id: string;
  reference_code: string;
  reservation_date: string;
  reservation_time: string;
  party_size: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  created_at: string;
}

export type BookingStep = 'details' | 'form' | 'confirmation';