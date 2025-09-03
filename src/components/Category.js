'use client';

import { useStore } from "@/context/StoreContext";

export default function Category() {
  const {selectedCategory, setSelectedCategory} = useStore();
  const categories = ['All', 'Bebidas', 'Snacks', 'Cigarros', 'Galletas', 'Dulces', 'Licores'];
  
  return (
      <section className="py-6 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>
  );
}