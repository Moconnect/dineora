interface HeroProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
}

export default function Hero({ searchTerm, setSearchTerm }: HeroProps) {
  return (
    <div className="bg-blue-600 text-white py-16 px-4 text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Perfect Table</h1>
      <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8">
        Discover and book the best restaurants in your city with just a few clicks.
      </p>
      
      <div className="max-w-2xl mx-auto">
        <input
          type="text"
          placeholder="Search by name or location..."
          className="w-full px-6 py-4 rounded-xl border-0 text-gray-900 text-lg focus:outline-none focus:ring-4 focus:ring-blue-400 shadow-lg"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );
}