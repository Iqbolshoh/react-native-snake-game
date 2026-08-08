// Ilon skinlari — do'konda sotib olinadi va tanlanadi
// gradient: [headColor, tailColor] — GameScreen'dagi blend() ishlatadi
export const SKINS = {
  classic: {
    id: 'classic',
    name: 'Klassik',
    head: '#4ade80',
    body: '#22c55e',
    tail: '#020617',
    price: 0,             // bepul
    icon: '💚',
  },
  gold: {
    id: 'gold',
    name: 'Oltin',
    head: '#fde047',
    body: '#eab308',
    tail: '#422006',
    price: 100,
    icon: '💛',
  },
  fire: {
    id: 'fire',
    name: 'Olov',
    head: '#fca5a5',
    body: '#ef4444',
    tail: '#450a0a',
    price: 150,
    icon: '🔥',
  },
  neon: {
    id: 'neon',
    name: 'Neon',
    head: '#67e8f9',
    body: '#06b6d4',
    tail: '#083344',
    price: 200,
    icon: '💎',
  },
  royal: {
    id: 'royal',
    name: 'Qirollik',
    head: '#d8b4fe',
    body: '#a855f7',
    tail: '#3b0764',
    price: 250,
    icon: '👑',
  },
  matrix: {
    id: 'matrix',
    name: 'Matrix',
    head: '#86efac',
    body: '#16a34a',
    tail: '#052e16',
    price: 300,
    icon: '🖥',
  },
};

export function getSkin(id) {
  return SKINS[id] || SKINS.classic;
}
