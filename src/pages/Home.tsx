import { useState, useMemo } from 'react';
import { restaurants } from '../data/restaurants';
import Hero from '../components/home/Hero';
import CategoryFilter from '../components/home/CategoryFilter';
import RestaurantList from '../components/home/RestaurantList';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [cuisineFilter, setCuisineFilter] = useState('All');

  const cuisines = useMemo(() => {
    const all = restaurants.map(r => r.cuisine);
    return ['All', ...Array.from(new Set(all))];
  }, []);

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter(r => {
      const matchesSearch = r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            r.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCuisine = cuisineFilter === 'All' || r.cuisine === cuisineFilter;
      return matchesSearch && matchesCuisine;
    });
  }, [searchTerm, cuisineFilter]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Hero searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <CategoryFilter 
        cuisines={cuisines} 
        cuisineFilter={cuisineFilter} 
        setCuisineFilter={setCuisineFilter} 
      />
      <main className="flex-grow max-w-7xl mx-auto px-4 py-6 w-full">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {filteredRestaurants.length} {filteredRestaurants.length === 1 ? 'Restaurant' : 'Restaurants'} Available
        </h2>
        <RestaurantList restaurants={filteredRestaurants} />
      </main>
    </div>
  );
}