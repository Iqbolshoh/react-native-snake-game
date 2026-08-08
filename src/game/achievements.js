// Yutuqlar ro'yxati.
// check(stats, gameCtx) — funksiya joriy holat asosida qulflanganmi/ochilganmi hal qiladi
// gameCtx: {score, apples, mode, comboMax, powerupsUsed, timeAliveMs}
export const ACHIEVEMENTS = [
  {
    id: 'first_apple',
    name: 'Birinchi olma',
    desc: 'Bitta olma yeng',
    icon: '🍎',
    coins: 5,
    check: (s) => s.totalApples >= 1,
  },
  {
    id: 'score_10',
    name: 'Boshlovchi',
    desc: '10 ochko to\'plang',
    icon: '🥉',
    coins: 10,
    check: (s, g) => (g && g.score >= 10) || s.bestScore >= 10,
  },
  {
    id: 'score_25',
    name: "O'yinchi",
    desc: '25 ochko to\'plang',
    icon: '🥈',
    coins: 20,
    check: (s, g) => (g && g.score >= 25) || s.bestScore >= 25,
  },
  {
    id: 'score_50',
    name: 'Usta',
    desc: '50 ochko to\'plang',
    icon: '🥇',
    coins: 40,
    check: (s, g) => (g && g.score >= 50) || s.bestScore >= 50,
  },
  {
    id: 'score_100',
    name: 'Afsonaviy',
    desc: '100 ochko to\'plang',
    icon: '🏆',
    coins: 100,
    check: (s, g) => (g && g.score >= 100) || s.bestScore >= 100,
  },
  {
    id: 'games_10',
    name: 'Qat\'iyatli',
    desc: '10 marta o\'ynang',
    icon: '🎮',
    coins: 15,
    check: (s) => s.gamesPlayed >= 10,
  },
  {
    id: 'games_50',
    name: 'Fanatik',
    desc: '50 marta o\'ynang',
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
    desc: '×3 komboga erishing',
    icon: '⚡',
    coins: 25,
    check: (s, g) => g && g.comboMax >= 3,
  },
  {
    id: 'combo_x5',
    name: 'Devor buzuvchi',
    desc: '×5 komboga erishing',
    icon: '💥',
    coins: 50,
    check: (s, g) => g && g.comboMax >= 5,
  },
  {
    id: 'time_60s',
    name: 'Chidamli',
    desc: 'Bir o\'yinda 60 soniya yashang',
    icon: '⏳',
    coins: 20,
    check: (s, g) => g && g.timeAliveMs >= 60000,
  },
  {
    id: 'powerup_first',
    name: 'Kuchni tuydim',
    desc: 'Birinchi power-up\'ni oling',
    icon: '✨',
    coins: 10,
    check: (s, g) => g && g.powerupsUsed >= 1,
  },
];

// Ochilgan yutuqlarni tekshirib, yangilarni qaytaradi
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
