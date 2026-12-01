import type { ReservationData } from '../../types';

interface BookingConfirmationProps {
  reference: string;
  restaurantName: string;
  data: ReservationData;
  onHomeClick: () => void;
}

export default function BookingConfirmation({ reference, restaurantName, data, onHomeClick }: BookingConfirmationProps) {
  return (
    <div className="p-6 md:p-10 text-center">
      <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h2>
      <p className="text-gray-600 mb-6">Your table has been successfully reserved.</p>

      <div className="bg-gray-50 rounded-xl p-6 text-left max-w-md mx-auto mb-8 border border-gray-200">
        <div className="flex justify-between mb-3">
          <span className="text-gray-500">Reference Code</span>
          <span className="font-mono font-bold text-blue-600 text-lg">{reference}</span>
        </div>
        <div className="border-t border-gray-200 my-3"></div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Restaurant</span>
            <span className="font-medium text-gray-900">{restaurantName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Date & Time</span>
            <span className="font-medium text-gray-900">{data.date} at {data.time}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Guests</span>
            <span className="font-medium text-gray-900">{data.guests}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Name</span>
            <span className="font-medium text-gray-900">{data.name}</span>
          </div>
        </div>
      </div>

      <p className="text-sm text-gray-500 mb-6">
        A confirmation email has been sent to <span className="font-medium text-gray-700">{data.email}</span>.
      </p>

      <button 
        onClick={onHomeClick}
        className="bg-gray-900 text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
      >
        Back to Home
      </button>
    </div>
  );
}