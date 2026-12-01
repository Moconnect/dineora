import type { Restaurant } from '../types'; // Note: '../types' automatically resolves to '../types/index.ts'

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Lumina Bistro',
    cuisine: 'Modern European',
    location: 'Downtown, Vienna',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    description: 'An elegant dining experience featuring seasonal ingredients and a curated wine list.',
    priceRange: '€€€',
    rating: 4.8,
  },
  {
    id: '2',
    name: 'Sakura Garden',
    cuisine: 'Japanese',
    location: 'West End, Vienna',
    imageUrl: 'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?auto=format&fit=crop&w=800&q=80',
    description: 'Authentic sushi and robatayaki in a serene, minimalist setting.',
    priceRange: '€€',
    rating: 4.6,
  },
  {
    id: '3',
    name: 'Trattoria Sole',
    cuisine: 'Italian',
    location: 'Old Town, Vienna',
    imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
    description: 'Rustic Italian flavors, handmade pasta, and a warm, family-friendly atmosphere.',
    priceRange: '€€',
    rating: 4.7,
  },
];