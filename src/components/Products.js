  'use client';

import { useStore } from "@/context/StoreContext";

  export default function Products() {
    const { selectedCategory, addToCart } = useStore();
    
    const products = [
      {
        id: 1,
        name: "Coca-Cola 500ml",
        description: "Refresco carbonatado original",
        price: 1.50,
        image: "🥤",
        category: "Bebidas",
        brand: "Coca-Cola"
      },
      {
        id: 2,
        name: "Meneito Original",
        description: "Snack de maíz con chile y limón",
        price: 0.75,
        image: "🌽",
        category: "Snacks",
        brand: "Productos Nica"
      },
      {
        id: 3,
        name: "Marlboro Gold",
        description: "Cigarrillos rubios suaves - Cajetilla",
        price: 4.25,
        image: "🚬",
        category: "Cigarros",
        brand: "Marlboro"
      },
      {
        id: 4,
        name: "Pepsi 2L",
        description: "Bebida cola familiar",
        price: 2.75,
        image: "🥤",
        category: "Bebidas",
        brand: "PepsiCo"
      },
      {
        id: 5,
        name: "Tortrix Picante",
        description: "Totopos de maíz con sabor picante",
        price: 1.25,
        image: "🔥",
        category: "Snacks",
        brand: "Tortrix"
      },
      {
        id: 6,
        name: "Lucky Strike",
        description: "Cigarrillos americanos - Cajetilla",
        price: 3.95,
        image: "🚬",
        category: "Cigarros",
        brand: "Lucky Strike"
      },
      {
        id: 7,
        name: "Galletas Pozuelo",
        description: "Galletas dulces tradicionales",
        price: 2.15,
        image: "🍪",
        category: "Galletas",
        brand: "Pozuelo"
      },
      {
        id: 8,
        name: "Victoria Cerveza",
        description: "Cerveza nacional nicaragüense 350ml",
        price: 1.85,
        image: "🍺",
        category: "Bebidas",
        brand: "Victoria"
      },
      {
        id: 9,
        name: "Chiclets Adams",
        description: "Chicles surtidos de colores",
        price: 0.50,
        image: "🟡",
        category: "Dulces",
        brand: "Adams"
      },
      {
        id: 10,
        name: "Café Presto",
        description: "Café soluble instantáneo 100g",
        price: 3.50,
        image: "☕",
        category: "Bebidas",
        brand: "Presto"
      },
      {
        id: 11,
        name: "Churros Nica",
        description: "Snack de harina frita con azúcar",
        price: 1.00,
        image: "🥨",
        category: "Snacks",
        brand: "Productos Nica"
      },
      {
        id: 12,
        name: "Ron Flor de Caña 7 años",
        description: "Ron premium nicaragüense 750ml",
        price: 18.50,
        image: "🥃",
        category: "Licores",
        brand: "Flor de Caña"
      }
    ];
    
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