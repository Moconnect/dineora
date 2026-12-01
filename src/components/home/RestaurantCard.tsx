import { Link } from 'react-router-dom';
import type { Restaurant } from '../../types';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <img 
        src={restaurant.imageUrl} 
        alt={restaurant.name} 
        className="w-full h-48 object-cover"
      />
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900">{restaurant.name}</h3>
          <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded flex items-center">
            {restaurant.rating} ★
          </span>
        </div>
        <p className="text-sm text-gray-600 mb-1">{restaurant.cuisine} • {restaurant.priceRange}</p>
        <p className="text-sm text-gray-500 mb-4 flex items-center">
          📍 {restaurant.location}
        </p>
        <div className="mt-auto">
          <Link 
            to={`/restaurant/${restaurant.id}`}
            className="block w-full text-center bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            View & Book
          </Link>
        </div>
      </div>
    </div>
  );
}