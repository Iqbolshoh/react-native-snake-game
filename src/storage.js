import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  BEST: '@snake:best',
  SETTINGS: '@snake:settings',
  STATS: '@snake:stats',
};

const DEFAULT_SETTINGS = {
  sound: true,      // (kelajakda) ovoz
  haptics: true,    // vibratsiya
  difficulty: 'normal', // 'easy' | 'normal' | 'hard'
};

const DEFAULT_STATS = {
  gamesPlayed: 0,
  totalApples: 0,
  totalDeaths: 0,
  totalPlayTimeMs: 0,
};

// --- Best score ---
export async function getBest() {
  try {
    const v = await AsyncStorage.getItem(KEYS.BEST);
    return v ? parseInt(v, 10) : 0;
  } catch {
    return 0;
  }
}

export async function saveBest(score) {
  try {
    await AsyncStorage.setItem(KEYS.BEST, String(score));
  } catch {}
}

// --- Settings ---
export async function getSettings() {
  try {
    const raw = await AsyncStorage.getItem(KEYS.SETTINGS);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function saveSettings(settings) {
  try {
    await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  } catch {}
}

// --- Stats ---
export async function getStats() {
  try {
    const raw = await AsyncStorage.getItem(KEYS.STATS);
    return raw ? { ...DEFAULT_STATS, ...JSON.parse(raw) } : DEFAULT_STATS;
  } catch {
    return DEFAULT_STATS;
  }
}

export async function updateStats(patch) {
  try {
    const current = await getStats();
    const next = { ...current };
    for (const k of Object.keys(patch)) {
      next[k] = (current[k] || 0) + patch[k];
    }
    await AsyncStorage.setItem(KEYS.STATS, JSON.stringify(next));
    return next;
  } catch {
    return null;
  }
}

export async function resetAll() {
  try {
    await AsyncStorage.multiRemove([KEYS.BEST, KEYS.SETTINGS, KEYS.STATS]);
  } catch {}
}
