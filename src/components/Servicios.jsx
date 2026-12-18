import { Wifi, Coffee, Users } from 'lucide-react';

export default function Servicios(){
    const beneficios = [
        {
        icono: <Wifi className="w-6 h-6 text-[#2D6A4F]" />,
        titulo: 'Wi-Fi de alta velocidad',
        descripcion: 'Conexión simétrica por fibra óptica de 1 Gbps con red de respaldo para videollamadas sin cortes.',
        },
        {
        icono: <Coffee className="w-6 h-6 text-[#2D6A4F]" />,
        titulo: 'Café de especialidad incluido',
        descripcion: 'Barra libre de café filtrado, espresso recién molido y té orgánico durante toda tu jornada.',
        },
        {
        icono: <Users className="w-6 h-6 text-[#2D6A4F]" />,
        titulo: 'Salas de reuniones privadas',
        descripcion: 'Espacios insonorizados equipados con pantallas 4K para tus llamadas o encuentros con clientes.',
        },
    ];
   
    return(
        <section id="servicios" className="bg-white py-20 border-y border-gray-100">
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-3xl font-bold text-[#1A1D20]">
                    ¿Por qué elegir Nexo Estudio?
                </h2>
                <p className="mt-3 text-gray-600">
                    Todo lo que necesitás para concentrarte y rendir al máximo, sin preocuparte por la logística.
                </p>
                </div>

                <div className="mt-12 grid md:grid-cols-3 gap-8">
                {beneficios.map((item, index) => (
                    <div
                    key={index}
                    className="bg-[#F8F9FA] p-8 rounded-2xl border border-gray-200/70 hover:shadow-md hover:-translate-y-1 transition-all"
                    >
                    <div className="w-12 h-12 bg-[#D8F3DC] rounded-xl flex items-center justify-center mb-5">
                        {item.icono}
                    </div>
                    <h3 className="text-xl font-semibold text-[#1A1D20]">
                        {item.titulo}
                    </h3>
                    <p className="mt-3 text-gray-600 leading-relaxed">
                        {item.descripcion}
                    </p>
                    </div>
                ))}
                </div>
            </div>
        </section>
    );
}