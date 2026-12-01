// Datos estáticos del juego. Revisa/amplía con la wiki oficial antes de publicar.
export const creation = [
  { title: 'El creador', text: 'Geometry Dash fue creado por Robert Topala, conocido como RobTop, desarrollador sueco en solitario que fundó RobTop Games.' },
  { title: 'Lanzamiento', text: 'Salió en agosto de 2013 para móviles y llegó a Steam a finales de 2014. Es un juego de plataformas de ritmo: saltas al compás de la música.' },
  { title: 'Un juego que crece', text: 'Recibió actualizaciones grandes (2.0, 2.1, 2.2) con nuevos modos, objetos, triggers y un editor de niveles que impulsó a una comunidad enorme.' },
  { title: 'El editor', text: 'Cualquier jugador puede crear y publicar niveles. Gran parte de la fama del juego viene de los niveles de la comunidad.' },
];

export const gamemodes = [
  { name: 'Cubo', color: '#7cff00', desc: 'El modo base. Salta sobre pinchos y huecos tocando la pantalla en el momento justo.' },
  { name: 'Nave (Ship)', color: '#00e5ff', desc: 'Mantén pulsado para subir y suelta para bajar. Vuelas por pasillos y techos.' },
  { name: 'Bola (Ball)', color: '#ff8a00', desc: 'Al tocar cambia la gravedad y ruedas por el suelo o el techo.' },
  { name: 'UFO', color: '#ffe600', desc: 'Cada toque da un pequeño salto en el aire, incluso estando en vuelo.' },
  { name: 'Wave (Dardo)', color: '#ff3df2', desc: 'Sube en diagonal al mantener y baja al soltar. Muy precisa y exigente.' },
  { name: 'Robot', color: '#b0b8ff', desc: 'Salta más alto cuanto más tiempo mantienes pulsado.' },
  { name: 'Araña (Spider)', color: '#a855f7', desc: 'Al tocar se teletransporta al techo o al suelo al instante.' },
  { name: 'Swing', color: '#ff2d4b', desc: 'Con cada toque invierte la gravedad mientras vuela, como un helicóptero.' },
];

export const portals = [
  { name: 'Portales de modo', color: '#7cff00', desc: 'Transforman tu icono en otro modo de juego (nave, bola, UFO, wave, robot, araña, swing).' },
  { name: 'Portales de gravedad', color: '#00e5ff', desc: 'Uno invierte la gravedad (hacia el techo) y el otro la restaura.' },
  { name: 'Portales de tamaño', color: '#ff3df2', desc: 'Hacen tu icono pequeño (mini) o lo devuelven a tamaño normal.' },
  { name: 'Portales de velocidad', color: '#ffe600', desc: 'Existen varios niveles: lento, normal, rápido y más rápidos. Cambian la velocidad del nivel.' },
  { name: 'Portales de espejo', color: '#ff8a00', desc: 'Invierten la dirección horizontal del nivel.' },
  { name: 'Portales duales', color: '#b0b8ff', desc: 'Dividen el control en dos iconos a la vez; el otro portal los une de nuevo.' },
  { name: 'Portales de teletransporte', color: '#a855f7', desc: 'Te mueven de un punto a otro del nivel, enlazados por pares.' },
];

export const extras = [
  { name: 'Orbes', color: '#ffe600', desc: 'Dan un impulso extra al tocar en el momento justo (amarillo, rosa, rojo, azul, verde, negro, de dash...).' },
  { name: 'Pads', color: '#ff3df2', desc: 'Plataformas que te lanzan solas al pisarlas, sin necesidad de tocar.' },
  { name: 'Monedas secretas', color: '#ffe600', desc: 'Monedas doradas escondidas en los niveles oficiales. Suelen exigir un camino alternativo o más riesgo.' },
  { name: 'Monedas de usuario', color: '#c0c0c0', desc: 'Monedas plateadas de niveles de la comunidad; se desbloquean al conseguir las monedas del nivel y reciben validación de estrellas.' },
  { name: 'Triggers', color: '#00e5ff', desc: 'Objetos invisibles que activan movimientos, colores, pulsos y efectos para dar vida al nivel.' },
];

// Niveles principales (monedas secretas: 3 por nivel)
export const levels = [
  { id: 1, name: 'Stereo Madness', difficulty: 'Easy', stars: 1, coins: 3, color: '#7cff00' },
  { id: 2, name: 'Back on Track', difficulty: 'Easy', stars: 2, coins: 3, color: '#7cff00' },
  { id: 3, name: 'Polargeist', difficulty: 'Normal', stars: 3, coins: 3, color: '#ffe600' },
  { id: 4, name: 'Dry Out', difficulty: 'Normal', stars: 4, coins: 3, color: '#ffe600' },
  { id: 5, name: 'Base After Base', difficulty: 'Hard', stars: 5, coins: 3, color: '#ff8a00' },
  { id: 6, name: 'Cant Let Go', difficulty: 'Hard', stars: 6, coins: 3, color: '#ff8a00' },
  { id: 7, name: 'Jumper', difficulty: 'Harder', stars: 7, coins: 3, color: '#ff2d4b' },
  { id: 8, name: 'Time Machine', difficulty: 'Harder', stars: 8, coins: 3, color: '#ff2d4b' },
];

// Cubos coleccionables de la tienda (productos de ejemplo)
export const gdProducts = [
  { id: 101, name: 'Cubo Neón', price: 4.99, rarity: 'Común', color: '#7cff00', accent: '#00e5ff' },
  { id: 102, name: 'Cubo Lava', price: 6.5, rarity: 'Común', color: '#ff8a00', accent: '#ffe600' },
  { id: 103, name: 'Cubo Hielo', price: 7.9, rarity: 'Raro', color: '#00e5ff', accent: '#ffffff' },
  { id: 104, name: 'Cubo Plasma', price: 9.99, rarity: 'Raro', color: '#ff3df2', accent: '#7cff00' },
  { id: 105, name: 'Cubo Eclipse', price: 14.99, rarity: 'Épico', color: '#a855f7', accent: '#ffe600' },
  { id: 106, name: 'Cubo Dorado', price: 24.99, rarity: 'Legendario', color: '#ffe600', accent: '#ff2d4b' },
];

export const rarityColor = { Común: 'default', Raro: 'secondary', Épico: 'info', Legendario: 'warning' };
