import { Truck, Package, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-500 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Todo lo que necesitás, a un click
          </h2>
          <p className="text-xl text-blue-100 mb-6 max-w-2xl mx-auto">
            Bebidas, snacks, cigarros y más. Entrega rápida a domicilio.
          </p>
          <div className="flex justify-center items-center space-x-8 text-sm">
            <div className="flex items-center space-x-2">
              <Truck size={20} />
              <span>Entrega en 30 min</span>
            </div>
            <div className="flex items-center space-x-2">
              <Package size={20} />
              <span>+500 productos</span>
            </div>
            <div className="flex items-center space-x-2">
              <Star fill="currentColor" size={20} />
              <span>4.8/5 estrellas</span>
            </div>
          </div>
        </div>
      </section>
  );
}