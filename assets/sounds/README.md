# Ovoz fayllari

Loyihada **5 ta WAV fayl** allaqachon mavjud — o'yin ovoz bilan ishlaydi! 🎵

| Fayl | Qachon | Xarakteri |
|---|---|---|
| `eat.wav` | Olma yeyilganda | Yuqori "blip" — 900-1200 Hz |
| `death.wav` | O'lganda | Pastga tushuvchi past tovush |
| `record.wav` | Yangi rekord | Uch nota (C-E-G-C do mажor akkord) |
| `powerup.wav` | Power-up olganda | Sehrli chime — bir necha oberton |
| `button.wav` | Tugma bosilganda | Qisqa click — 1200 Hz |

Bu fayllar Node script bilan sintez qilingan (`scratchpad/gen-sounds.js`).
Yuqori sifat kerak bo'lsa, ularni almashtirsangiz bo'ladi.

## Yaxshiroq ovozlar bilan almashtirish

Agar sifatli tovush kerak bo'lsa, MP3 fayllarni bu papkaga qo'ying:

```
assets/sounds/eat.mp3
assets/sounds/death.mp3
assets/sounds/record.mp3
assets/sounds/powerup.mp3
assets/sounds/button.mp3
```

`src/sound.js` avval **.mp3** ni qidiradi, keyin **.wav** ga qaytadi.
Ya'ni MP3 qo'shsangiz — u ustunlik oladi, WAV'lar zaxira sifatida qoladi.

## Bepul manba (MP3)

- 🎵 https://pixabay.com/sound-effects/  (attribution shart emas)
- 🎧 https://freesound.org  (ba'zilariga attribution kerak)
- 🎬 https://mixkit.co/free-sound-effects/  (tez va sifatli)

## Sozlamalar

Foydalanuvchi **Settings** ekranidan ovozni o'chirib qo'yishi mumkin.
`sound: false` bo'lsa hech qanday effekt jaranglamaydi.
