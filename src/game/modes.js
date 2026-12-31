// Per-mode configuration: the single source of truth
// GameScreen reads it and behaves accordingly
export const MODE_CONFIG = {
  classic: {
    label: 'Classic',
    wrapEdges: false,     // walls are deadly
    dieOnSelf: true,      // hitting yourself is deadly
    obstacles: 0,         // number of rocks
    timeLimitSec: 0,      // 0 = never expires
    scoreMultiplier: 1,
  },
  endless: {
    label: 'Endless',
    wrapEdges: true,      // leaves one edge, comes back on the other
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
    timeLimitSec: 60,     // 60 seconds
    scoreMultiplier: 2,   // double points
  },
  obstacles: {
    label: 'Obstacles',
    wrapEdges: false,
    dieOnSelf: true,
    obstacles: 10,        // 10 rocks
    timeLimitSec: 0,
    scoreMultiplier: 2,   // harder → more points
  },
  zen: {
    label: 'Zen',
    wrapEdges: true,      // wraps around the edges
    dieOnSelf: false,     // passes through itself
    obstacles: 0,
    timeLimitSec: 0,
    scoreMultiplier: 1,
  },
};

// Generates rock positions for the given mode,
// skipping the snake and other occupied cells
export function generateObstacles(mode, cols, rows, snakeCells = []) {
  const cfg = MODE_CONFIG[mode];
  if (!cfg || cfg.obstacles === 0) return [];

  const banned = new Set(snakeCells.map((c) => `${c.x},${c.y}`));
  // Also keep a 7×7 zone around the snake's head free (a fair start)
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
