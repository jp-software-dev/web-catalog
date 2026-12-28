// Datos del negocio: única fuente de verdad para contacto, redes y SEO.
// El teléfono y WhatsApp son reales; el resto es de ejemplo y debe reemplazarse antes de usar el sitio comercialmente.

export const business = {
  name: 'Refacciones',
  tagline: 'Catálogo y Taller Especializado',
  description: 'Taller y refaccionaria especializada en transmisiones automáticas y direcciones hidráulicas.',
  siteUrl: 'https://web-catalog-alpha.vercel.app',

  phoneDisplay: 'tu número aquí',
  whatsappNumber: '527298369274',
  email: 'tu correo aquí',

  address: {
    locality: 'Ciudad de México',
    region: 'CDMX',
    country: 'MX',
    display: 'Ciudad de México',
  },

  hours: [
    { days: 'Lunes a Viernes', time: '9:00am - 6:00pm', schema: 'Mo-Fr 09:00-18:00' },
    { days: 'Sábados', time: '9:00am - 2:00pm', schema: 'Sa 09:00-14:00' },
  ],

  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61591900231802',
    instagram: 'https://www.instagram.com/vanguard.devsec',
    tiktok: 'https://www.tiktok.com/@vanguarddevsec',
    youtube: 'https://www.youtube.com/@vanguarddevsec',
    linkedin: 'https://www.linkedin.com/in/vanguarddevsec',
  },

  mapsEmbedUrl: 'https://www.google.com/maps?q=Ciudad+de+Mexico,Mexico&output=embed',
  googleReviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Refacciones',
} as const;

export const whatsappLink = (message?: string): string =>
  `https://wa.me/${business.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

export const phoneLink = whatsappLink();
export const emailLink = '#';
