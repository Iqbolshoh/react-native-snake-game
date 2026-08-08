// Ovoz menejeri
// Fayllar hali assets/sounds/ ga qo'yilmagan bo'lsa ham crash bo'lmaydi —
// require() ni try/catch bilan o'raymiz va bo'sh no-op qaytaramiz.
//
// FOYDALANUVCHI KEYIN QO'SHISHI KERAK:
//   assets/sounds/eat.mp3
//   assets/sounds/death.mp3
//   assets/sounds/record.mp3
//   assets/sounds/powerup.mp3
//   assets/sounds/button.mp3
//
// Bepul manba: https://pixabay.com/sound-effects/  yoki  https://freesound.org

import { Audio } from 'expo-av';

let enabled = true;
const cache = {};

// Sound module — har bir tovushni bir marta yuklab, cache'da saqlab qo'yamiz
function safeRequire(name) {
  try {
    switch (name) {
      case 'eat':
        return require('../assets/sounds/eat.mp3');
      case 'death':
        return require('../assets/sounds/death.mp3');
      case 'record':
        return require('../assets/sounds/record.mp3');
      case 'powerup':
        return require('../assets/sounds/powerup.mp3');
      case 'button':
        return require('../assets/sounds/button.mp3');
      default:
        return null;
    }
  } catch {
    return null;
  }
}

// Modulni bir marta sozlaymiz — pastki rejimda ham jaranglasin
let audioModeConfigured = false;
async function ensureAudioMode() {
  if (audioModeConfigured) return;
  try {
    await Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
    });
    audioModeConfigured = true;
  } catch {}
}

export function setSoundEnabled(v) {
  enabled = v;
}

export async function play(name) {
  if (!enabled) return;
  const src = safeRequire(name);
  if (!src) return; // fayl yo'q — jim
  try {
    await ensureAudioMode();
    // Har safar yangi Sound instansiyasi — parallel jaranglash uchun
    const { sound } = await Audio.Sound.createAsync(src, {
      shouldPlay: true,
      volume: 0.9,
    });
    // O'ynab bo'lgach avtomatik yuklashdan bo'shatamiz
    sound.setOnPlaybackStatusUpdate((status) => {
      if (status.didJustFinish) {
        sound.unloadAsync().catch(() => {});
      }
    });
  } catch {
    // Ovoz muvaffaqiyatsiz — o'yin davom etsin
  }
}

// Qulay shortcut'lar
export const eat = () => play('eat');
export const death = () => play('death');
export const record = () => play('record');
export const powerup = () => play('powerup');
export const button = () => play('button');
