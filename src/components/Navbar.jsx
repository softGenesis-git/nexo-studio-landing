import { useState } from 'react';
import { Coffee, Menu, X } from 'lucide-react';

export default function Navbar() {
    const [menuAbierto, setMenuAbierto] = useState(false);

    const cerrarMenu = () => setMenuAbierto(false);
    return (
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
        <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
            <a
            href="#inicio"
            onClick={cerrarMenu}
            className="flex items-center gap-2 text-xl font-bold text-[#2D6A4F]"
            >
            <Coffee className="w-6 h-6" />
            <span>Nexo Estudio</span>
            </a>

            {/* Menú en escritorio (md en adelante) */}
            <div className="hidden md:flex gap-8 items-center text-sm font-medium">
            <a href="#servicios" className="text-gray-600 hover:text-[#2D6A4F] transition-colors">
                Espacios
            </a>
            <a href="#planes" className="text-gray-600 hover:text-[#2D6A4F] transition-colors">
                Planes
            </a>
            <a href="#contacto" className="text-gray-600 hover:text-[#2D6A4F] transition-colors">
                Contacto
            </a>
            <a
                href="#contacto"
                className="bg-[#2D6A4F] hover:bg-[#1B4332] text-white px-5 py-2.5 rounded-lg transition-colors shadow-sm"
            >
                Reservar día
            </a>
            </div>

            {/* Botón hamburguesa en móvil/tablet */}
            <button
            type="button"
            onClick={() => setMenuAbierto(!menuAbierto)}
            aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuAbierto}
            className="md:hidden p-2 rounded-lg text-[#1A1D20] hover:bg-gray-100 transition-colors cursor-pointer"
            >
            {menuAbierto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
        </nav>

        {/* Menú desplegable en móvil */}
        {menuAbierto && (
            <div className="md:hidden bg-white border-b border-gray-200 px-4 py-4 flex flex-col gap-4 text-sm font-medium">
            <a
                href="#servicios"
                onClick={cerrarMenu}
                className="text-gray-700 hover:text-[#2D6A4F] py-1"
            >
                Espacios
            </a>
            <a
                href="#planes"
                onClick={cerrarMenu}
                className="text-gray-700 hover:text-[#2D6A4F] py-1"
            >
                Planes
            </a>
            <a
                href="#contacto"
                onClick={cerrarMenu}
                className="text-gray-700 hover:text-[#2D6A4F] py-1"
            >
                Contacto
            </a>
            <a
                href="#contacto"
                onClick={cerrarMenu}
                className="bg-[#2D6A4F] hover:bg-[#1B4332] text-white text-center px-5 py-2.5 rounded-lg transition-colors"
            >
                Reservar día
            </a>
            </div>
        )}
        </header>
    );
}