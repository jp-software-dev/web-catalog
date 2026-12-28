import VideoBackground from './VideoBackground';
import nosotrosHistoria from '../assets/images/taller-historia.jpg';
import nosotros1 from '../assets/images/nosotros-experiencia.jpg';
import nosotros2 from '../assets/images/nosotros-calidad.jpg';
import nosotros3 from '../assets/images/nosotros-garantia.jpg';

const values = [
  { title: 'Experiencia técnica', img: nosotros1, text: 'Contamos con años de experiencia diagnosticando y reparando sistemas hidráulicos y transmisiones automáticas de todas las marcas.' },
  { title: 'Calidad original', img: nosotros2, text: 'Utilizamos exclusivamente refacciones OEM y de alto rendimiento para asegurar que tu reparación sea duradera y confiable.' },
  { title: 'Garantía total', img: nosotros3, text: 'Cada servicio y pieza que sale de nuestras instalaciones cuenta con garantía por escrito para tu total tranquilidad.' },
];

export default function About() {
  return (
    <div className="w-full bg-brand-dark">
      <section className="relative min-h-[60vh] flex items-center justify-center bg-brand-black overflow-hidden">
        <VideoBackground opacity="opacity-30" />
        <div className="absolute inset-0 bg-brand-dark/60"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-8 animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight">Expertos en <span className="text-brand-gold">Transmisiones</span> y Direcciones.</h1>
        </div>
      </section>

      <section className="bg-brand-black/90 backdrop-blur-md py-24 px-4 border-y border-gray-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="text-3xl font-black text-white leading-tight">Nuestra obsesión por el <span className="text-brand-gold">detalle mecánico.</span></h2>
            <p className="text-gray-400 leading-relaxed text-lg">
              Somos un taller y refaccionaria dedicado exclusivamente a resolver los problemas más complejos de tu vehículo. Ya sea que busques una pieza específica o requieras una reconstrucción completa de tu caja automática.
            </p>
            <p className="text-gray-400 leading-relaxed text-lg">
              Nuestro equipo de técnicos te brindará una solución honesta, rápida y con garantía. Trabajamos con los estándares más altos de la industria automotriz.
            </p>
          </div>
          <div className="w-full md:w-1/2">
            <img src={nosotrosHistoria} alt="Nuestra historia en el taller" loading="lazy" decoding="async" className="w-full h-auto rounded-sm border border-gray-800 shadow-2xl transition-all duration-500" />
          </div>
        </div>
      </section>

      <section className="bg-brand-dark py-20 px-4">
        <div className="max-w-6xl mx-auto divide-y divide-gray-800">
          {values.map(({ title, text, img }) => (
            <div key={title} className="flex flex-col md:flex-row md:even:flex-row-reverse gap-10 items-center py-12 first:pt-0 last:pb-0">
              <img src={img} alt={title} loading="lazy" decoding="async" className="w-full md:w-1/2 h-64 object-cover rounded-sm" />
              <div className="w-full md:w-1/2">
                <h3 className="text-2xl font-black text-white mb-3">{title}</h3>
                <p className="text-gray-400 text-lg leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}