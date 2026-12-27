  'use client';

import { products } from "@/app/products";
import { useStore } from "@/context/StoreContext";

  export default function Products() {
    const { selectedCategory, addToCart } = useStore();
    const filteredProducts = selectedCategory === 'All'
      ? products
      : products.filter( product => product.category === selectedCategory);

    return (
      <section className="py-12">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {filteredProducts.map(product => (
                <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-4 border border-gray-100">
                  <div className="text-center mb-3">
                    <div className="text-4xl mb-2">{product.image}</div>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                      {product.brand}
                    </span>
                  </div>
                  
                  <h3 className="font-semibold text-gray-900 mb-1 text-sm">{product.name}</h3>
                  <p className="text-gray-600 text-xs mb-3 line-clamp-2">{product.description}</p>
                  
                  <div className="flex flex-col space-y-2">
                    <span className="text-lg font-bold text-blue-600">${product.price}</span>
                    <button
                      onClick={() => addToCart(product)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Agregar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
    );
  }