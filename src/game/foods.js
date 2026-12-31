import { colors } from '../theme';

// Food types: each has its own look and effect
export const FOOD_TYPES = {
  apple: {
    emoji: '🍎',
    color: colors.danger,
    score: 1,
    growBy: 1,
    ttl: 0,        // 0 = never expires
    weight: 100,   // spawn weight
    glow: 6,
  },
  gold: {
    emoji: '🌟',
    color: colors.gold,
    score: 5,
    growBy: 2,
    ttl: 8000,     // 8 seconds
    weight: 15,
    glow: 14,
  },
  diamond: {
    emoji: '💎',
    color: '#22d3ee',
    score: 10,
    growBy: 3,
    ttl: 6000,     // 6 seconds
    weight: 5,
    glow: 18,
  },
};

// Picks a bonus food type (weighted random, never an apple)
export function pickBonusFoodType() {
  const bonuses = [
    { type: 'gold', w: FOOD_TYPES.gold.weight },
    { type: 'diamond', w: FOOD_TYPES.diamond.weight },
  ];
  const total = bonuses.reduce((s, b) => s + b.w, 0);
  let r = Math.random() * total;
  for (const b of bonuses) {
    if (r < b.w) return b.type;
    r -= b.w;
  }
  return 'gold';
}
