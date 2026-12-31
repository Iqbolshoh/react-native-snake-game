// Achievement list.
// check(stats, gameCtx) decides from the current state whether it is unlocked
// gameCtx: {score, apples, mode, comboMax, powerupsUsed, timeAliveMs}
export const ACHIEVEMENTS = [
  {
    id: 'first_apple',
    name: 'Birinçi olma',
    desc: 'Bitta olma yeng',
    icon: '🍎',
    coins: 5,
    check: (s) => s.totalApples >= 1,
  },
  {
    id: 'score_10',
    name: 'Boşlovçi',
    desc: '10 oçko töplang',
    icon: '🥉',
    coins: 10,
    check: (s, g) => (g && g.score >= 10) || s.bestScore >= 10,
  },
  {
    id: 'score_25',
    name: "Öyinçi",
    desc: '25 oçko töplang',
    icon: '🥈',
    coins: 20,
    check: (s, g) => (g && g.score >= 25) || s.bestScore >= 25,
  },
  {
    id: 'score_50',
    name: 'Usta',
    desc: '50 oçko töplang',
    icon: '🥇',
    coins: 40,
    check: (s, g) => (g && g.score >= 50) || s.bestScore >= 50,
  },
  {
    id: 'score_100',
    name: 'Afsonaviy',
    desc: '100 oçko töplang',
    icon: '🏆',
    coins: 100,
    check: (s, g) => (g && g.score >= 100) || s.bestScore >= 100,
  },
  {
    id: 'games_10',
    name: 'Qat\'iyatli',
    desc: '10 marta öynang',
    icon: '🎮',
    coins: 15,
    check: (s) => s.gamesPlayed >= 10,
  },
  {
    id: 'games_50',
    name: 'Fanatik',
    desc: '50 marta öynang',
    icon: '🎯',
    coins: 50,
    check: (s) => s.gamesPlayed >= 50,
  },
  {
    id: 'apples_100',
    name: 'Olma ustasi',
    desc: 'Jami 100 olma yeng',
    icon: '🍏',
    coins: 30,
    check: (s) => s.totalApples >= 100,
  },
  {
    id: 'combo_x3',
    name: 'Kombo!',
    desc: '×3 komboga erişing',
    icon: '⚡',
    coins: 25,
    check: (s, g) => g && g.comboMax >= 3,
  },
  {
    id: 'combo_x5',
    name: 'Devor buzuvçi',
    desc: '×5 komboga erişing',
    icon: '💥',
    coins: 50,
    check: (s, g) => g && g.comboMax >= 5,
  },
  {
    id: 'time_60s',
    name: 'Çidamli',
    desc: 'Bir öyinda 60 soniya yaşang',
    icon: '⏳',
    coins: 20,
    check: (s, g) => g && g.timeAliveMs >= 60000,
  },
  {
    id: 'powerup_first',
    name: 'Kuçni tuydim',
    desc: 'Birinçi power-up\'ni oling',
    icon: '✨',
    coins: 10,
    check: (s, g) => g && g.powerupsUsed >= 1,
  },
];

// Checks every locked achievement and returns the newly unlocked ones
export function evaluate(stats, gameCtx, unlockedIds) {
  const unlocked = new Set(unlockedIds || []);
  const newly = [];
  for (const a of ACHIEVEMENTS) {
    if (unlocked.has(a.id)) continue;
    try {
      if (a.check(stats, gameCtx)) newly.push(a);
    } catch {}
  }
  return newly;
}
