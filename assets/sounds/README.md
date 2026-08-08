# Ovoz fayllari

Bu papkaga quyidagi 5 ta MP3 faylni qo'ying:

| Fayl | Qachon jaranglaydi | Tavsiya qidiruv |
|---|---|---|
| `eat.mp3` | Har olma yeganda | "pop", "eat", "chomp", "bite" |
| `death.mp3` | O'yin tugaganda | "game over", "fail", "explosion" |
| `record.mp3` | Yangi rekord qo'yilganda | "fanfare", "win", "achievement", "level up" |
| `powerup.mp3` | Power-up olganda | "power up", "coin", "collect", "magic" |
| `button.mp3` | Tugma bosilganda | "click", "tap", "ui click" |

## Fayllarni qayerdan olish (BEPUL):

- 🎵 https://pixabay.com/sound-effects/  (attribution talab qilinmaydi)
- 🎧 https://freesound.org  (ba'zilariga attribution kerak, ta'rifni o'qing)
- 🎬 https://mixkit.co/free-sound-effects/  (tez va sifatli)

## Talab:

- Format: MP3 (yoki M4A/WAV — `src/sound.js` ni yangilash kerak)
- Uzunligi: 0.2–2 soniya (qisqa effektlar)
- Hajmi: har biri < 100 KB (o'yin hajmini kichik ushlash uchun)

## Fayl qo'shilganidan keyin:

Hech nima qilish shart emas! `src/sound.js` avtomatik topib jaranglatadi.
Agar fayl yo'q bo'lsa, kod jim turadi va crash bo'lmaydi.

## Sozlamalar:

Foydalanuvchi Settings ekranidan ovozni o'chirib qo'yishi mumkin.
`sound: false` bo'lsa hech qanday effekt jaranglamaydi.
