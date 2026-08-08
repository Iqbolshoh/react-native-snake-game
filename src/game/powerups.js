import { colors } from '../theme';

// Power-up turlari
// duration=0 => bir martalik ta'sir (masalan shield, shrink)
// duration>0 => vaqti chegaralangan ta'sir
export const POWERUP_TYPES = {
  speed: {
    emoji: '⚡',
    color: colors.warning,
    duration: 5000,       // 5 sekundga tezlik oshadi
    label: 'Speed',
    speedMult: 0.6,       // 60% interval (tezroq)
  },
  slow: {
    emoji: '🐌',
    color: '#84cc16',
    duration: 5000,
    label: 'Slow-mo',
    speedMult: 1.6,       // sekinlashadi (osonroq boshqarish)
  },
  shield: {
    emoji: '🛡',
    color: '#3b82f6',
    duration: 0,          // ishlatilguncha turadi
    label: 'Shield',
  },
  ghost: {
    emoji: '👻',
    color: '#a78bfa',
    duration: 5000,
    label: 'Ghost',       // o'zidan o'tib ketaveradi
  },
  magnet: {
    emoji: '🧲',
    color: '#f43f5e',
    duration: 6000,
    label: 'Magnet',      // ovqat ilonga yaqinlashadi
  },
  shrink: {
    emoji: '✂️',
    color: '#06b6d4',
    duration: 0,
    label: 'Shrink',      // bir zumda ilonni yarim qiladi
  },
};

// Random tanlash — hammasi teng ehtimol
export function pickRandomPowerup() {
  const keys = Object.keys(POWERUP_TYPES);
  return keys[Math.floor(Math.random() * keys.length)];
}

// Aktiv effektlar to'plami uchun boshlang'ich holat
export function createEmptyEffects() {
  return {
    shield: false,
    ghostUntil: 0,
    speedUntil: 0,
    slowUntil: 0,
    magnetUntil: 0,
  };
}

// Hozirgi vaqt uchun aktivmi?
export function isActive(effects, name, now) {
  if (name === 'shield') return effects.shield;
  const untilKey = name + 'Until';
  return effects[untilKey] && effects[untilKey] > now;
}
