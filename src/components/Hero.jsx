import { ArrowRight } from 'lucide-react';
import heroCoworking from '../assets/hero-coworking.jpg';

export default function Hero() {
return (
    <section id="inicio" className="max-w-6xl mx-auto px-4 py-16 md:py-24">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block bg-[#D8F3DC] text-[#2D6A4F] text-sm font-semibold px-3 py-1 rounded-full mb-4">
            Coworking & Café de Especialidad
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-[#1A1D20] leading-tight">
            Tu espacio de trabajo ideal, con el mejor café
          </h1>
          <p className="mt-5 text-lg text-gray-600 leading-relaxed">
            Conectate, creá y colaborá en un entorno luminoso y tranquilo diseñado para trabajadores remotos, freelancers y equipos creativos.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#planes"
              className="inline-flex items-center gap-2 bg-[#2D6A4F] hover:bg-[#1B4332] text-white px-6 py-3.5 rounded-lg font-medium transition-all shadow-sm"
            >
              Ver planes
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#servicios"
              className="border border-gray-300 hover:border-[#2D6A4F] text-[#1A1D20] hover:text-[#2D6A4F] bg-white px-6 py-3.5 rounded-lg font-medium transition-colors"
            >
              Conocer el espacio
            </a>
          </div>
        </div>

        <div className="relative">
          <img
            src={heroCoworking}
            alt="Espacio de coworking y trabajo colaborativo en Nexo Estudio"
            className="rounded-2xl shadow-xl object-cover w-full h-105"
          />
        </div>
      </div>
    </section>
  );
}