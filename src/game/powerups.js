import { colors } from '../theme';

// Power-up types
// duration=0 => one-off effect (e.g. shield, shrink)
// duration>0 => timed effect
export const POWERUP_TYPES = {
  speed: {
    emoji: '⚡',
    color: colors.warning,
    duration: 5000,       // faster for 5 seconds
    label: 'Speed',
    speedMult: 0.6,       // 60% tick interval (faster)
  },
  slow: {
    emoji: '🐌',
    color: '#84cc16',
    duration: 5000,
    label: 'Slow-mo',
    speedMult: 1.6,       // slower (easier to steer)
  },
  shield: {
    emoji: '🛡',
    color: '#3b82f6',
    duration: 0,          // lasts until used
    label: 'Shield',
  },
  ghost: {
    emoji: '👻',
    color: '#a78bfa',
    duration: 5000,
    label: 'Ghost',       // passes through its own body
  },
  magnet: {
    emoji: '🧲',
    color: '#f43f5e',
    duration: 6000,
    label: 'Magnet',      // food drifts towards the snake
  },
  shrink: {
    emoji: '✂️',
    color: '#06b6d4',
    duration: 0,
    label: 'Shrink',      // instantly halves the snake
  },
};

// Random pick: all types are equally likely
export function pickRandomPowerup() {
  const keys = Object.keys(POWERUP_TYPES);
  return keys[Math.floor(Math.random() * keys.length)];
}

// Initial state of the active effects
export function createEmptyEffects() {
  return {
    shield: false,
    ghostUntil: 0,
    speedUntil: 0,
    slowUntil: 0,
    magnetUntil: 0,
  };
}

// Is the effect active right now?
export function isActive(effects, name, now) {
  if (name === 'shield') return effects.shield;
  const untilKey = name + 'Until';
  return effects[untilKey] && effects[untilKey] > now;
}
