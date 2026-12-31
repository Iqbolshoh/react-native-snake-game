import * as Haptics from 'expo-haptics';
import * as sound from './sound';

// Controlled in one place, so settings.haptics=false turns it off easily
let enabled = true;

export function setHapticsEnabled(v) {
  enabled = v;
}

// tap(): sound + haptic for button presses. The sound is muted by
// sound.setSoundEnabled(false), the haptic by setHapticsEnabled(false).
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
