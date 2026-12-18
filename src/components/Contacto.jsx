import { useState } from 'react';
import { MapPin, Clock, Mail, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contacto() {
const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: '',
  });
  const [error, setError] = useState('');
  const [enviado, setEnviado] = useState(false);

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const manejarEnvio = (e) => {
    e.preventDefault();

    const nombreLimpio = formData.nombre.trim();
    const emailLimpio = formData.email.trim();
    const mensajeLimpio = formData.mensaje.trim();

    if (nombreLimpio.length < 2) {
      setError('Por favor, ingresá tu nombre completo (al menos 2 caracteres).');
      return;
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLimpio);
    if (!emailValido) {
      setError('Por favor, ingresá un correo electrónico válido.');
      return;
    }

    if (mensajeLimpio.length < 10) {
      setError('Contanos un poco más en tu mensaje (mínimo 10 caracteres).');
      return;
    }

    setError('');
    setEnviado(true);
  };

  const resetearFormulario = () => {
    setFormData({ nombre: '', email: '', mensaje: '' });
    setError('');
    setEnviado(false);
  };

  return (
    <section id="contacto" className="max-w-6xl mx-auto px-4 py-20">
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8 md:p-12 grid md:grid-cols-2 gap-12">
        {/* Columna izquierda: Información */}
        <div>
          <h2 className="text-3xl font-bold text-[#1A1D20]">
            Reservá tu lugar o consultanos
          </h2>
          <p className="mt-3 text-gray-600 leading-relaxed">
            Completá el formulario y te confirmamos disponibilidad en menos de 2 horas. Tu primer café va por nuestra cuenta.
          </p>

          <div className="mt-8 space-y-4 text-sm text-gray-600">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-[#2D6A4F] shrink-0" />
              <span>Av. Libertador 1420, Piso 2 — Zona Centro</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#2D6A4F] shrink-0" />
              <span>Lunes a Viernes de 8:00 a 20:00 hs</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#2D6A4F] shrink-0" />
              <span>hola@nexoestudio.com</span>
            </div>
          </div>
        </div>

        {/* Columna derecha: Formulario */}
        <div>
          {enviado ? (
            <div className="h-full flex flex-col items-center justify-center text-center bg-[#D8F3DC]/40 rounded-2xl p-8 border border-[#2D6A4F]/20">
              <CheckCircle2 className="w-12 h-12 text-[#2D6A4F] mb-3" />
              <h3 className="text-xl font-bold text-[#1A1D20]">¡Consulta enviada!</h3>
              <p className="mt-2 text-gray-600 text-sm">
                Gracias, <strong>{formData.nombre.trim()}</strong>. Te responderemos a{' '}
                <strong>{formData.email.trim()}</strong> a la brevedad.
              </p>
              <button
                type="button"
                onClick={resetearFormulario}
                className="mt-6 text-sm font-medium text-[#2D6A4F] underline cursor-pointer"
              >
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <form onSubmit={manejarEnvio} noValidate className="flex flex-col gap-4">
              {error && (
                <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label htmlFor="nombre" className="block text-sm font-medium text-[#1A1D20] mb-1">
                  Nombre completo
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={manejarCambio}
                  placeholder="Ej. Ana García"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#2D6A4F]"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#1A1D20] mb-1">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={manejarCambio}
                  placeholder="ana@ejemplo.com"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#2D6A4F]"
                />
              </div>

              <div>
                <label htmlFor="mensaje" className="block text-sm font-medium text-[#1A1D20] mb-1">
                  ¿Qué plan o día te interesa?
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows="3"
                  value={formData.mensaje}
                  onChange={manejarCambio}
                  placeholder="Contanos cuándo te gustaría venir..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#2D6A4F]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="mt-2 bg-[#2D6A4F] hover:bg-[#1B4332] text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-sm cursor-pointer"
              >
                Enviar consulta
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}