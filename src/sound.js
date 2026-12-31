// Sound manager (expo-audio)
// A missing file in assets/sounds/ must never crash the app, so every
// require() is wrapped in try/catch and falls back to a silent no-op.
//
// Optional higher-quality MP3 files (they win over the bundled WAVs):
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
  // Try .mp3 first, then .wav for every sound
  // (an added MP3 automatically takes priority)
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

// Configure the audio mode once so sounds play even in silent mode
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

// Create a new player per call so sounds can overlap
export async function play(name) {
  if (!enabled) return;
  const src = safeRequire(name);
  if (!src) return; // no file: stay silent
  try {
    await ensureAudioMode();
    const player = createAudioPlayer(src);
    player.volume = 0.9;
    player.play();
    // Release the player once playback finishes
    const sub = player.addListener('playbackStatusUpdate', (status) => {
      if (status.didJustFinish) {
        try {
          sub.remove();
          player.release();
        } catch {}
      }
    });
  } catch {
    // Sound failed: keep the game running
  }
}

export const eat = () => play('eat');
export const death = () => play('death');
export const record = () => play('record');
export const powerup = () => play('powerup');
export const button = () => play('button');
