'use client';

import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useStore } from "@/context/StoreContext";

export default function Header() {
  const { getCartItemsCount, setIsCartOpen } = useStore();

  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <Image 
                src="/logo.png" 
                alt="Logo Pulpería Nicaragua" 
                width={48}
                height={48}
                className="object-contain bg-white rounded-full p-1 w-auto h-12 brightness-110"
                priority
              />
              <div>
                <h1 className="text-2xl font-bold">Pulpería Nicaragua</h1>
                <p className="text-blue-100 text-sm">Tu tienda de confianza online</p>
              </div>
            </div>
             
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative bg-blue-700 hover:bg-blue-800 px-6 py-3 rounded-lg transition-colors flex items-center space-x-2 shadow-md"
            >
              <ShoppingCart size={20} />
              <span className="font-medium">Carrito</span>
              {getCartItemsCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-blue-900 rounded-full w-6 h-6 text-sm font-bold flex items-center justify-center">
                  {getCartItemsCount()}
                </span>
              )}
            </button>
          </div>
        </div>
    </header>
  );
}