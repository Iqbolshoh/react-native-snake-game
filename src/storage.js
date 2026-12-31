import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  BEST: '@snake:best',
  SETTINGS: '@snake:settings',
  STATS: '@snake:stats',
  ACHIEVEMENTS: '@snake:achievements',
  COINS: '@snake:coins',
  LEADERBOARD: '@snake:leaderboard',
  OWNED_SKINS: '@snake:ownedSkins',
  ACTIVE_SKIN: '@snake:activeSkin',
};

const DEFAULT_SETTINGS = {
  sound: true,
  haptics: true,
  difficulty: 'normal',
};

const DEFAULT_STATS = {
  gamesPlayed: 0,
  totalApples: 0,
  totalDeaths: 0,
  totalPlayTimeMs: 0,
  bestScore: 0,           // used by checks such as score_10 and score_25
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
    // Keep stats.bestScore in sync too (used by achievement checks)
    const stats = await getStats();
    if (score > (stats.bestScore || 0)) {
      stats.bestScore = score;
      await AsyncStorage.setItem(KEYS.STATS, JSON.stringify(stats));
    }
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

// --- Achievements ---
export async function getUnlockedAchievements() {
  try {
    const raw = await AsyncStorage.getItem(KEYS.ACHIEVEMENTS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function unlockAchievements(ids) {
  try {
    const current = await getUnlockedAchievements();
    const merged = Array.from(new Set([...current, ...ids]));
    await AsyncStorage.setItem(KEYS.ACHIEVEMENTS, JSON.stringify(merged));
    return merged;
  } catch {
    return [];
  }
}

// --- Coins ---
export async function getCoins() {
  try {
    const v = await AsyncStorage.getItem(KEYS.COINS);
    return v ? parseInt(v, 10) : 0;
  } catch {
    return 0;
  }
}

export async function addCoins(n) {
  try {
    const cur = await getCoins();
    const next = cur + n;
    await AsyncStorage.setItem(KEYS.COINS, String(next));
    return next;
  } catch {
    return 0;
  }
}

// --- Leaderboard (top 10 per mode) ---
export async function getLeaderboard() {
  try {
    const raw = await AsyncStorage.getItem(KEYS.LEADERBOARD);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export async function addToLeaderboard(mode, entry) {
  try {
    const all = await getLeaderboard();
    const list = all[mode] || [];
    list.push({ ...entry, date: Date.now() });
    list.sort((a, b) => b.score - a.score);
    all[mode] = list.slice(0, 10);
    await AsyncStorage.setItem(KEYS.LEADERBOARD, JSON.stringify(all));
    return all[mode];
  } catch {
    return [];
  }
}

// --- Skins ---
export async function getOwnedSkins() {
  try {
    const raw = await AsyncStorage.getItem(KEYS.OWNED_SKINS);
    const owned = raw ? JSON.parse(raw) : [];
    // The classic skin is always free
    if (!owned.includes('classic')) owned.push('classic');
    return owned;
  } catch {
    return ['classic'];
  }
}

export async function ownSkin(id) {
  try {
    const owned = await getOwnedSkins();
    if (!owned.includes(id)) owned.push(id);
    await AsyncStorage.setItem(KEYS.OWNED_SKINS, JSON.stringify(owned));
    return owned;
  } catch {
    return [];
  }
}

export async function getActiveSkin() {
  try {
    const v = await AsyncStorage.getItem(KEYS.ACTIVE_SKIN);
    return v || 'classic';
  } catch {
    return 'classic';
  }
}

export async function setActiveSkin(id) {
  try {
    await AsyncStorage.setItem(KEYS.ACTIVE_SKIN, id);
  } catch {}
}

// Spend coins (only when there are enough)
export async function spendCoins(amount) {
  try {
    const cur = await getCoins();
    if (cur < amount) return { ok: false, coins: cur };
    const next = cur - amount;
    await AsyncStorage.setItem(KEYS.COINS, String(next));
    return { ok: true, coins: next };
  } catch {
    return { ok: false, coins: 0 };
  }
}

export async function resetAll() {
  try {
    await AsyncStorage.multiRemove(Object.values(KEYS));
  } catch {}
}
