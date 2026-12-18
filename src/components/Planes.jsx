import { Check } from 'lucide-react';

export default function Planes() {
  return (
    <section id="planes" className="max-w-6xl mx-auto px-4 py-20">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-[#1A1D20]">
          Planes flexibles a tu ritmo
        </h2>
        <p className="mt-3 text-gray-600">
          Elegí la modalidad que mejor se adapte a tu semana de trabajo. Sin contratos forzosos.
        </p>
      </div>

      <div className="mt-12 grid md:grid-cols-3 gap-8 items-center">
        {/* Plan 1 */}
        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold text-[#1A1D20]">Pase Diario</h3>
          <div className="mt-4 flex items-baseline gap-1">
            <span className="text-4xl font-bold text-[#1A1D20]">$15</span>
            <span className="text-gray-500 text-sm">USD / día</span>
          </div>
          <ul className="mt-6 space-y-3 text-gray-600 text-sm">
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#2D6A4F]" /> Acceso de 8:00 a 20:00 hs
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#2D6A4F]" /> Puesto en área compartida
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#2D6A4F]" /> Café de especialidad libre
            </li>
          </ul>
          <a
            href="#contacto"
            className="mt-8 block text-center border border-[#2D6A4F] text-[#2D6A4F] hover:bg-[#D8F3DC]/50 py-2.5 rounded-lg font-medium transition-colors"
          >
            Elegir pase
          </a>
        </div>

        {/* Plan 2 (Destacado) */}
        <div className="bg-white p-8 rounded-2xl border-2 border-[#2D6A4F] shadow-xl relative">
          <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#2D6A4F] text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
            Más elegido
          </span>
          <h3 className="text-lg font-semibold text-[#1A1D20]">Plan Semanal</h3>
          <div className="mt-4 flex items-baseline gap-1">
            <span className="text-4xl font-bold text-[#1A1D20]">$60</span>
            <span className="text-gray-500 text-sm">USD / semana</span>
          </div>
          <ul className="mt-6 space-y-3 text-gray-600 text-sm">
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#2D6A4F]" /> 5 días corridos de acceso
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#2D6A4F]" /> 2 horas de sala de reuniones
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#2D6A4F]" /> Café de especialidad y snacks
            </li>
          </ul>
          <a
            href="#contacto"
            className="mt-8 block text-center bg-[#2D6A4F] hover:bg-[#1B4332] text-white py-3 rounded-lg font-medium transition-colors shadow-sm"
          >
            Elegir plan
          </a>
        </div>

        {/* Plan 3 */}
        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold text-[#1A1D20]">Membresía Mensual</h3>
          <div className="mt-4 flex items-baseline gap-1">
            <span className="text-4xl font-bold text-[#1A1D20]">$180</span>
            <span className="text-gray-500 text-sm">USD / mes</span>
          </div>
          <ul className="mt-6 space-y-3 text-gray-600 text-sm">
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#2D6A4F]" /> Acceso ilimitado 24/7
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#2D6A4F]" /> Escritorio fijo y locker privado
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#2D6A4F]" /> 8 horas de sala de reuniones
            </li>
          </ul>
          <a
            href="#contacto"
            className="mt-8 block text-center border border-[#2D6A4F] text-[#2D6A4F] hover:bg-[#D8F3DC]/50 py-2.5 rounded-lg font-medium transition-colors"
          >
            Elegir membresía
          </a>
        </div>
      </div>
    </section>
  );
}