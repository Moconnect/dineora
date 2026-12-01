interface CategoryFilterProps {
  cuisines: string[];
  cuisineFilter: string;
  setCuisineFilter: (value: string) => void;
}

export default function CategoryFilter({ cuisines, cuisineFilter, setCuisineFilter }: CategoryFilterProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex items-center space-x-4 overflow-x-auto pb-2 scrollbar-hide">
        <span className="text-gray-700 font-medium whitespace-nowrap">Filter by cuisine:</span>
        <select
          className="px-4 py-2 rounded-lg border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white min-w-[200px]"
          value={cuisineFilter}
          onChange={(e) => setCuisineFilter(e.target.value)}
        >
          {cuisines.map((cuisine) => (
            <option key={cuisine} value={cuisine}>
              {cuisine}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}