import * as Haptics from 'expo-haptics';
import * as sound from './sound';

// Yagona joyda boshqarish, settings.haptics=false bo'lsa o'chirish oson
let enabled = true;

export function setHapticsEnabled(v) {
  enabled = v;
}

// tap() — button bosishlarda ovoz + haptic. Ovoz sound.setSoundEnabled(false)
// bo'lsa jim, haptic setHapticsEnabled(false) bo'lsa jim.
export function tap() {
  sound.button();
  if (!enabled) return;
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
}

export function eat() {
  if (!enabled) return;
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
}

export function death() {
  if (!enabled) return;
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
}

export function record() {
  if (!enabled) return;
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
}
