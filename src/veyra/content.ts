export type SystemId = 'battery' | 'drive' | 'optics'
export const systems = {
  battery: {
    index: '01', label: 'Batería', category: 'Almacenamiento de energía', title: 'La energía\nbajo tus pies.',
    short: 'Explorar la batería',
    description: 'La batería de tracción almacena la energía eléctrica y alimenta al sistema motriz. En este concepto va abajo, bajo la cabina.',
    benefit: 'Al ser baja y plana, deja libre la cabina.',
    image: '/media/battery-blue.webp', anchor: { x: 64, y: 72 },
    points: [
      { label: 'Módulos de celdas', text: 'Las celdas, agrupadas en módulos, guardan la energía.', x: 31, y: 42 },
      { label: 'Conexión de alto voltaje', text: 'Las conexiones naranjas marcan el recorrido de alto voltaje en esta ilustración.', x: 27, y: 55 },
      { label: 'Carcasa protectora', text: 'La carcasa sostiene y protege el conjunto.', x: 49, y: 49 },
    ],
  },
  drive: {
    index: '02', label: 'Motor eléctrico', category: 'Entrega de potencia', title: 'Electricidad\nen movimiento.',
    short: 'Explorar el motor',
    description: 'El motor eléctrico convierte la energía en giro. Un reductor lleva ese giro a las ruedas.',
    benefit: 'El control del par da una respuesta inmediata en las ruedas.',
    image: '/media/drive-blue.webp', anchor: { x: 25, y: 48 },
    points: [
      { label: 'Bobinado del estator', text: 'Las bobinas fijas crean un campo magnético giratorio.', x: 32, y: 46 },
      { label: 'Rotor', text: 'El rotor gira dentro del estator y mueve el eje.', x: 24, y: 49 },
      { label: 'Engranaje reductor', text: 'El engranaje baja la velocidad de giro y aumenta el par en las ruedas.', x: 48, y: 51 },
    ],
  },
  optics: {
    index: '03', label: 'Faros', category: 'Luz y óptica', title: 'Luz\ncon precisión.',
    short: 'Explorar los faros',
    description: 'Dentro del faro, un módulo LED produce la luz y una lente la convierte en un haz controlado.',
    benefit: 'La luz se reparte donde el camino la necesita.',
    image: '/media/lenses-blue.webp', anchor: { x: 36, y: 60 },
    points: [
      { label: 'Lente de proyección', text: 'La lente dirige la luz según el patrón diseñado.', x: 32.9, y: 55.7 },
      { label: 'Módulo LED', text: 'La fuente de luz va detrás de la óptica.', x: 50.3, y: 57.2 },
      { label: 'Disipador', text: 'Las aletas de metal disipan el calor del conjunto.', x: 61.9, y: 56.3 },
    ],
  },
} as const
export const systemIds: SystemId[] = ['battery', 'drive', 'optics']
export type HotspotId = SystemId | 'wheels' | 'paint'
export const hotspots: { id: HotspotId; index: string; label: string; anchor: { x: number; y: number }; target: SystemId | null }[] = [
  ...(['battery', 'drive'] as const).map(id => ({ id, index: systems[id].index, label: systems[id].label, anchor: systems[id].anchor, target: id })),
  { id: 'paint', index: '03', label: 'Color de carrocería', anchor: { x: 55, y: 51 }, target: null },
  { id: 'wheels', index: '04', label: 'Diseño de rines', anchor: { x: 48, y: 71 }, target: null },
]

// Enable each pair only after first/last frames, crop and color have been checked.
export const clips: Record<SystemId, { forward: string; reverse: string; enabled: boolean }> = {
  battery: { forward: '/media/battery-forward.mp4', reverse: '/media/battery-reverse.mp4', enabled: false },
  drive: { forward: '/media/drive-forward.mp4', reverse: '/media/drive-reverse.mp4', enabled: false },
  optics: { forward: '/media/optics-forward.mp4', reverse: '/media/optics-reverse.mp4', enabled: false },
}
