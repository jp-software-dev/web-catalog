import VideoBackground from './VideoBackground';
import Faq from './Faq';
import VeyraScene from '../veyra/VeyraScene';
import { Link } from 'react-router-dom';
import homePasion from '../assets/images/taller-pasion.jpg';
import { routes } from '../routes';
import { business } from '../data/business';
import type { Brand } from '../data/inventory';

// Marcas destacadas: cada una abre el catálogo filtrado por esa marca
const featuredBrands: Brand[] = ['Ford', 'Nissan', 'Chevrolet', 'Volkswagen', 'Honda'];

export default function Home() {
  return (
    <div className="w-full bg-brand-dark">
      <VeyraScene />

      <div className="relative w-full py-24 flex items-center justify-start overflow-hidden bg-brand-black">
        <VideoBackground opacity="opacity-50" />
        <div className="absolute inset-0 bg-brand-black/70"></div>
        <div className="relative z-10 px-4 lg:px-16 max-w-7xl w-full animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight max-w-3xl">
            Precisión <span className="text-brand-gold">Mecánica</span><br/> para tu Vehículo.
          </h2>
          <p className="text-lg md:text-xl text-gray-200 font-medium mt-6 max-w-2xl">
            Especialistas en Taller y Refacciones de Transmisiones Automáticas y Direcciones Hidráulicas.
          </p>
          <Link to={routes.catalog.path} className="group mt-10 px-10 py-4 bg-brand-gold text-black font-black rounded-sm hover:bg-brand-goldlight transition-all flex items-center gap-2 w-max">
            Catálogo Online
          </Link>
        </div>
      </div>

      <div className="bg-brand-card/90 border-y border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-10 md:gap-20 items-center">
          {featuredBrands.map((brand) => (
            <Link
              key={brand}
              to={`${routes.catalog.path}?marca=${encodeURIComponent(brand)}`}
              aria-label={`Ver refacciones ${brand}`}
              className="text-2xl font-bold text-gray-300 hover:text-white transition-colors"
            >
              {brand}
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-brand-dark py-24 px-4 border-b border-gray-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2 relative group">
            <img src={homePasion} alt="Mecánico trabajando en el taller" loading="lazy" decoding="async" className="relative z-10 w-full h-auto object-cover rounded-sm transition-all duration-700 shadow-2xl border border-gray-800" />
          </div>
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">Impulsados por la pasión por la <span className="text-brand-gold">mecánica automotriz</span>.</h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              En {business.name} nos especializamos en ofrecer atención técnica excepcional a clientes que exigen perfección en el tren motriz de su vehículo.
              <br/><br/>
              Desde diagnósticos de transmisiones automáticas hasta la reconstrucción de direcciones hidráulicas, cada servicio y pieza está diseñada para restaurar el valor y funcionamiento de tu auto.
            </p>
            <Link to={routes.contact.path} className="group bg-brand-gold text-black px-6 py-3 rounded-sm font-bold hover:bg-brand-goldlight transition-colors flex items-center gap-2 w-max">
              Ubicación
            </Link>
          </div>
        </div>
      </div>

      <Faq />
    </div>
  );
}
