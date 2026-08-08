// Har bir rejim uchun konfiguratsiya — yagona manba
// GameScreen bu ma'lumotni o'qib, tegishli xatti-harakatni bajaradi
export const MODE_CONFIG = {
  classic: {
    label: 'Classic',
    wrapEdges: false,     // devorga uriladi
    dieOnSelf: true,      // o'ziga urilsa o'lim
    obstacles: 0,         // to'siqlar soni
    timeLimitSec: 0,      // 0 = cheksiz
    scoreMultiplier: 1,
  },
  endless: {
    label: 'Endless',
    wrapEdges: true,      // chetdan chiqib qaytadan kiradi
    dieOnSelf: true,
    obstacles: 0,
    timeLimitSec: 0,
    scoreMultiplier: 1,
  },
  timeattack: {
    label: 'Time Attack',
    wrapEdges: false,
    dieOnSelf: true,
    obstacles: 0,
    timeLimitSec: 60,     // 60 sekund
    scoreMultiplier: 2,   // ochkolar 2 barobar
  },
  obstacles: {
    label: 'Obstacles',
    wrapEdges: false,
    dieOnSelf: true,
    obstacles: 10,        // 10 ta tosh
    timeLimitSec: 0,
    scoreMultiplier: 2,   // qiyinroq → ochko ko'p
  },
  zen: {
    label: 'Zen',
    wrapEdges: true,      // chetdan chiqadi
    dieOnSelf: false,     // o'ziga o'tib ketaveradi
    obstacles: 0,
    timeLimitSec: 0,
    scoreMultiplier: 1,
  },
};

// Berilgan rejim uchun to'siqlar joyini generatsiya qiladi
// snake va boshqa band bo'lgan katakchalar hisobga olinadi
export function generateObstacles(mode, cols, rows, snakeCells = []) {
  const cfg = MODE_CONFIG[mode];
  if (!cfg || cfg.obstacles === 0) return [];

  const banned = new Set(snakeCells.map((c) => `${c.x},${c.y}`));
  // Ilon boshi atrofidagi 5×5 zonani ham band qilib olamiz (odilona start)
  const head = snakeCells[0];
  if (head) {
    for (let dx = -3; dx <= 3; dx++) {
      for (let dy = -3; dy <= 3; dy++) {
        banned.add(`${head.x + dx},${head.y + dy}`);
      }
    }
  }

  const obstacles = [];
  let attempts = 0;
  while (obstacles.length < cfg.obstacles && attempts < 500) {
    const x = Math.floor(Math.random() * cols);
    const y = Math.floor(Math.random() * rows);
    const key = `${x},${y}`;
    if (!banned.has(key)) {
      obstacles.push({ x, y });
      banned.add(key);
    }
    attempts += 1;
  }
  return obstacles;
}
