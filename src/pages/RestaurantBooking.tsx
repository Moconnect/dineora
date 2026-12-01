import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { restaurants } from '../data/restaurants';
import type { ReservationData, BookingStep } from '../types';
import ReservationForm from '../components/reservation/ReservationForm';
import BookingConfirmation from '../components/reservation/BookingConfirmation';

export default function RestaurantBooking() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const restaurant = restaurants.find((r) => r.id === id);
  const [step, setStep] = useState<BookingStep>('details');
  const [reservationData, setReservationData] = useState<ReservationData | null>(null);
  const [bookingReference, setBookingReference] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!restaurant) {
      navigate('/');
    }
  }, [restaurant, navigate]);

  if (!restaurant) return null;

  const handleFormSubmit = async (data: ReservationData) => {
    setIsSubmitting(true);
    const referenceCode = `LR-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    try {
      // 🚀 MOCK DATABASE CALL: Simulates a 1-second network request
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // If you had a real backend, you would check for errors here.
      // For now, we just assume it succeeded.
      
      setBookingReference(referenceCode);
      setReservationData(data);
      setStep('confirmation');
    } catch (error) {
      console.error('Booking failed:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 flex flex-col">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden w-full">
        {step === 'details' && (
          <div className="p-6 md:p-8 space-y-6">
            <img src={restaurant.imageUrl} alt={restaurant.name} className="w-full h-64 object-cover rounded-xl" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{restaurant.name}</h1>
              <p className="text-blue-600 font-medium mt-1">{restaurant.cuisine} • {restaurant.location}</p>
              <p className="text-gray-600 mt-4 leading-relaxed">{restaurant.description}</p>
            </div>
            <button 
              onClick={() => setStep('form')}
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold text-lg hover:bg-blue-700 transition shadow-md"
            >
              Proceed to Reservation
            </button>
          </div>
        )}

        {step === 'form' && (
          <ReservationForm 
            restaurantName={restaurant.name}
            onSubmit={handleFormSubmit}
            onBack={() => setStep('details')}
            isSubmitting={isSubmitting}
          />
        )}

        {step === 'confirmation' && reservationData && (
          <BookingConfirmation 
            reference={bookingReference}
            restaurantName={restaurant.name}
            data={reservationData}
            onHomeClick={() => navigate('/')}
          />
        )}
      </div>
    </div>
  );
}