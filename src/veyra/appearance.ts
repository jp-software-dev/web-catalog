export type AppearanceMode = 'paint' | 'wheels'
export const baseExterior = '/media/exterior-polished.webp'
export type AppearanceOption = { id: string; label: string; image: string; color?: string }
export const appearanceOptions: Record<AppearanceMode, AppearanceOption[]> = {
  paint: [
    { id: 'silver', label: 'Plata estudio', color: '#c9cfd2', image: baseExterior },
    { id: 'electric', label: 'Verde eléctrico', color: '#edff39', image: '/media/config/electric-green.webp' },
    { id: 'lime', label: 'Verde lima', color: '#9fdc32', image: '/media/config/lime-green.webp' },
    { id: 'sky', label: 'Azul cielo', color: '#708fa2', image: '/media/config/sky-blue.webp' },
    { id: 'graphite', label: 'Grafito', color: '#30363c', image: '/media/config/graphite.webp' },
  ],
  wheels: [
    { id: 'original', label: 'Multirrayos', image: baseExterior },
    { id: 'aero', label: 'Disco aerodinámico', image: '/media/config/wheels-aero.webp' },
    { id: 'forged', label: 'Forjado deportivo', image: '/media/config/wheels-forged.webp' },
  ],
}

export function canUseHotspot(active: AppearanceMode | null, id: string, closing: boolean) {
  return !closing && (!active || active === id)
}
