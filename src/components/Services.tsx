import VideoBackground from './VideoBackground';
import servicio1 from '../assets/images/servicio-diagnostico.jpg';
import servicio2 from '../assets/images/servicio-transmision.jpg';
import servicio3 from '../assets/images/servicio-direccion.jpg';
import { whatsappLink } from '../data/business';

export default function Services() {
  const services = [
    { title: "Reconstrucción Transmisiones", desc: "Reparación total con piezas originales para tu caja de velocidades.", img: servicio2 },
    { title: "Diagnóstico Computarizado", desc: "Escaneo avanzado de transmisiones para detectar fallas y códigos.", img: servicio1 },
    { title: "Reparación de Direcciones", desc: "Solución a fugas, dureza y ruidos en sistemas de dirección hidráulica.", img: servicio3 }
  ];

  const steps = [
    { title: 'Diagnóstico', desc: 'Escaneo computarizado y revisión física para encontrar la causa real de la falla.' },
    { title: 'Cotización', desc: 'Te explicamos el problema y te enviamos un presupuesto claro, sin cargos ocultos.' },
    { title: 'Reparación', desc: 'Técnicos especialistas trabajan con refacciones OEM y de alto rendimiento.' },
    { title: 'Entrega con Garantía', desc: 'Prueba de manejo final y garantía por escrito en cada servicio.' },
  ];

  return (
    <section className="relative py-24 px-4 min-h-screen">
      <VideoBackground opacity="opacity-30" />
      <div className="absolute inset-0 bg-brand-dark/90"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto space-y-16 animate-fade-in-up">
        <div className="text-center max-w-3xl mx-auto border-b border-gray-800 pb-10">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6">Paquetes <span className="text-brand-gold">Premium</span> de Taller</h1>
          <p className="text-gray-400 text-lg">Servicio especializado por expertos en hidráulica y tren motriz.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((srv, i) => (
            <div key={srv.title} className={`bg-brand-card/90 backdrop-blur-sm rounded-sm border border-gray-800 overflow-hidden hover:border-brand-gold transition-colors shadow-2xl flex flex-col group ${i === 0 ? 'md:col-span-2 md:flex-row' : ''}`}>
              <div className={`overflow-hidden relative ${i === 0 ? 'h-64 md:h-80 md:w-3/5' : 'h-64'}`}>
                <img src={srv.img} alt={srv.title} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className={`p-8 space-y-4 flex flex-col flex-grow ${i === 0 ? 'md:w-2/5 md:justify-center' : ''}`}>
                <h2 className="text-2xl font-black text-white">{srv.title}</h2>
                <p className="text-gray-300 font-medium flex-grow">{srv.desc}</p>
                <a href={whatsappLink(`Hola, quisiera solicitar cotización sobre ${srv.title}`)} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 mt-auto text-brand-gold font-bold text-sm hover:text-brand-gold pt-4 transition-colors">
                  Solicitar Cotización
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Cómo trabajamos */}
        <div className="pt-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black text-white">Cómo <span className="text-brand-gold">Trabajamos</span></h2>
          </div>
          <ol className="max-w-3xl mx-auto divide-y divide-gray-800 list-decimal pl-6 marker:text-brand-gold marker:font-black marker:text-xl">
            {steps.map((step) => (
              <li key={step.title} className="py-5 pl-3">
                <h3 className="text-lg font-black text-white">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}