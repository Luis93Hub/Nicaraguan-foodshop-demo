import { Phone, Mail, MapPin } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h4 className="text-xl font-bold mb-4 flex items-center">
              <Image 
                src="/logo.png" 
                alt="Logo Pulpería Nicaragua" 
                width={32}
                height={32}
                className="object-contain mr-2 bg-white rounded-full p-1 w-auto h-12 brightness-110"
              /> 
              Pulpería Nicaragua
            </h4>
            <p className="text-blue-100 mb-4">
              Tu tienda online de confianza. Productos de calidad con entrega rápida 
              en toda el área metropolitana de Managua.
            </p>
          </div>
          
          <div>
            <h5 className="font-bold mb-4">Contacto</h5>
            <div className="space-y-2 text-blue-100 text-sm">
              <div className="flex items-center space-x-2">
                <Phone size={16} />
                <span>+505 2222-3333</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={16} />
                <span>contact.drunic@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={16} />
                <span>Nicaragua</span>
              </div>
            </div>
          </div>
          
          <div>
            <h5 className="font-bold mb-4">Horarios</h5>
            <div className="text-blue-100 space-y-1 text-sm">
              <p>Lunes - Domingo</p>
              <p>7:00 AM - 11:00 PM</p>
              <p className="text-yellow-400 font-medium mt-3">
                ¡Entregas hasta las 10:30 PM!
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-blue-800 mt-8 pt-6 text-center text-blue-100 text-sm">
          <p>&copy; 2025 Demo elaborado por Drunic. Todos los derechos reservados.</p>
          <p className="mt-1">Venta responsable de productos para mayores de edad</p>
        </div>
      </div>
    </footer>
  );
}