export default function Footer() {
  return (
    <footer className="bg-[#1A1D20] text-gray-300 py-8 mt-16">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <p>© 2026 Nexo Estudio. Todos los derechos reservados.</p>
        <div className="flex gap-4">
          <a href="#inicio" className="hover:text-white">Instagram</a>
          <a href="#inicio" className="hover:text-white">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}