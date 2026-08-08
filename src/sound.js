// Ovoz menejeri (expo-audio)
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

import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';

let enabled = true;

function safeRequire(name) {
  // Har bir tovush uchun avval .mp3, keyin .wav ni sinab ko'ramiz
  // (foydalanuvchi MP3 qo'shsa avtomatik ustunlik beriladi)
  try {
    switch (name) {
      case 'eat':
        try { return require('../assets/sounds/eat.mp3'); } catch {}
        return require('../assets/sounds/eat.wav');
      case 'death':
        try { return require('../assets/sounds/death.mp3'); } catch {}
        return require('../assets/sounds/death.wav');
      case 'record':
        try { return require('../assets/sounds/record.mp3'); } catch {}
        return require('../assets/sounds/record.wav');
      case 'powerup':
        try { return require('../assets/sounds/powerup.mp3'); } catch {}
        return require('../assets/sounds/powerup.wav');
      case 'button':
        try { return require('../assets/sounds/button.mp3'); } catch {}
        return require('../assets/sounds/button.wav');
      default:
        return null;
    }
  } catch {
    return null;
  }
}

// Audio mode ni bir marta sozlaymiz — silent modda ham ishlashi uchun
let audioModeConfigured = false;
async function ensureAudioMode() {
  if (audioModeConfigured) return;
  try {
    await setAudioModeAsync({
      playsInSilentMode: true,
      shouldRouteThroughEarpiece: false,
    });
    audioModeConfigured = true;
  } catch {}
}

export function setSoundEnabled(v) {
  enabled = v;
}

// Har chaqiruv uchun yangi player yaratish — parallel jaranglash uchun
export async function play(name) {
  if (!enabled) return;
  const src = safeRequire(name);
  if (!src) return; // fayl yo'q — jim
  try {
    await ensureAudioMode();
    const player = createAudioPlayer(src);
    player.volume = 0.9;
    player.play();
    // Playback tugagach avtomatik yopish
    const sub = player.addListener('playbackStatusUpdate', (status) => {
      if (status.didJustFinish) {
        try {
          sub.remove();
          player.release();
        } catch {}
      }
    });
  } catch {
    // Ovoz muvaffaqiyatsiz — o'yin davom etsin
  }
}

export const eat = () => play('eat');
export const death = () => play('death');
export const record = () => play('record');
export const powerup = () => play('powerup');
export const button = () => play('button');
