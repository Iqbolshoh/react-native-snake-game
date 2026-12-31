# 🔊 Sound Files

The project already ships **5 WAV files**, so the game has sound out of the box. 🎵

| File | When it plays | Character |
|---|---|---|
| `eat.wav` | an apple is eaten | high "blip", 900–1200 Hz |
| `death.wav` | the snake dies | falling low tone |
| `record.wav` | a new record | three notes (C–E–G–C major chord) |
| `powerup.wav` | a power-up is picked up | magic chime with a few overtones |
| `button.wav` | a button is pressed | short click, 1200 Hz |

These files were synthesized with a small Node script. Replace them whenever you want higher quality.

## Swapping in better sounds

Drop MP3 files with the same names into this folder:

```
assets/sounds/eat.mp3
assets/sounds/death.mp3
assets/sounds/record.mp3
assets/sounds/powerup.mp3
assets/sounds/button.mp3
```

`src/sound.js` looks for the **.mp3** first and falls back to the **.wav**,
so an added MP3 takes priority and the WAVs stay as the fallback.

## Free sources (MP3)

- 🎵 https://pixabay.com/sound-effects/ (no attribution required)
- 🎧 https://freesound.org (some files require attribution)
- 🎬 https://mixkit.co/free-sound-effects/ (fast and good quality)

## Settings

Players can turn sound off on the **Settings** screen.
With `sound: false`, no effect plays at all.
