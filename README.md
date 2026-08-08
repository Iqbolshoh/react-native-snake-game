# 🐍 Snake Pro

Zamonaviy, professional darajadagi Snake o'yini — React Native va Expo yordamida yaratildi.

![Version](https://img.shields.io/badge/version-1.0.0-green)
![Platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android-blue)
![Expo SDK](https://img.shields.io/badge/Expo%20SDK-54-black)

## ✨ Xususiyatlar

### 🎮 5 ta o'yin rejimi
- **Classic** — klassik ilon, devor va o'ziga urilma
- **Endless** — devor yo'q, chetdan chiqib qaytadan kiradi
- **Time Attack** — 60 sekundda maksimal ochko yig'ing (2× bonus)
- **Obstacles** — maydonda toshlar (2× bonus)
- **Zen** — o'lim yo'q, dam olish uchun

### ⚡ 6 ta Power-up
- ⚡ **Speed** (5s) — tezlashadi
- 🐌 **Slow** (5s) — sekinlashadi
- 🛡 **Shield** — bir urilishni yutadi
- 👻 **Ghost** (5s) — o'zidan o'tib ketadi
- 🧲 **Magnet** (6s) — ovqat o'ziga tortiladi
- ✂️ **Shrink** — ilonni yarim uzunligiga tushiradi

### 🍎 3 ta ovqat turi
- 🍎 **Olma** — +1 ochko
- 🌟 **Oltin** — +5 ochko (8s TTL)
- 💎 **Olmos** — +10 ochko (6s TTL)

### 🏆 Progress tizimi
- **12 ta yutuq** — score, kombo, chidamlilik uchun
- **Kombo tizimi** — x2, x3, x5, x8 gacha ko'paytiruvchi
- **Leaderboard** — har rejim uchun top-10
- **Statistika** — jami o'yin, olma, vaqt
- **Tanga (coins)** — o'yin va yutuqlardan

### 🛒 Do'kon
- **6 ta ilon skin** — Klassik, Oltin, Olov, Neon, Qirollik, Matrix
- Tanga bilan sotib olinadi

### 🎨 Vizual polish
- Screen shake o'lim vaqtida
- Zarra portlashi (particle burst)
- Ovqat pulsatsiyasi
- Gradient ilon tanasi
- Grid pattern (zebra fon)
- Silliq animatsiyalar (Countdown, Modallar, Popuplar)

### 📱 Zamonaviy
- SafeArea (iPhone notch/Dynamic Island)
- Share button (score ulashish)
- Haptic feedback (turli darajalar)
- Ovoz effektlari (opsional, MP3 fayllari qo'shilsa)
- Tutorial (birinchi marta ochilganda)
- Dark rejim

## 🚀 Ishga tushirish

### Talablar
- Node.js 18+
- npm yoki yarn
- iOS uchun: **Expo Go** ilovasi (App Store'dan)
- Android uchun: **Expo Go** ilovasi (Play Store'dan)

### Qadamlar

```bash
# Loyihani klonlash
git clone git@github.com:Iqbolshoh/react-native-snake-game.git
cd react-native-snake-game

# Paketlarni o'rnatish
npm install

# Ishga tushirish (tunnel — Wi-Fi muammosisiz)
npx expo start --tunnel
```

Terminal'da QR kod chiqadi:
- **iOS:** Camera ilovasida QR kodni skanerlang
- **Android:** Expo Go'ning "Scan QR code" tugmasini bosing

## 📁 Loyiha strukturasi

```
react-native-game/
├── App.js                        # Router va bosh sozlash
├── src/
│   ├── theme.js                  # Dizayn tokenlari
│   ├── storage.js                # AsyncStorage abstraksiyasi
│   ├── sound.js                  # expo-av ovoz menejeri
│   ├── haptics.js                # expo-haptics
│   ├── game/
│   │   ├── modes.js              # 5 ta rejim konfiguratsiyasi
│   │   ├── foods.js              # Ovqat turlari
│   │   ├── powerups.js           # Power-up ta'riflari
│   │   ├── achievements.js       # 12 ta yutuq
│   │   └── skins.js              # 6 ta ilon skini
│   ├── screens/
│   │   ├── MenuScreen.js
│   │   ├── ModesScreen.js
│   │   ├── GameScreen.js         # Asosiy o'yin logikasi
│   │   ├── SettingsScreen.js
│   │   ├── StatsScreen.js
│   │   ├── AchievementsScreen.js
│   │   ├── LeaderboardScreen.js
│   │   ├── ShopScreen.js
│   │   └── AboutScreen.js
│   └── components/
│       ├── Countdown.js          # 3-2-1-GO
│       ├── PauseMenu.js
│       ├── GameOverModal.js
│       ├── TutorialOverlay.js
│       ├── ScorePopup.js         # +1 float animatsiyasi
│       ├── ParticleBurst.js      # Zarra effektlari
│       ├── BoardGrid.js          # Zebra fon
│       ├── FoodItem.js           # Pulsatsiyalanuvchi ovqat
│       ├── EffectsBar.js         # Aktiv power-uplar HUD
│       └── ComboBadge.js         # x2/x3/x5 ko'rsatgich
└── assets/
    └── sounds/
        └── README.md             # MP3 fayllari qo'shish yo'riqnomasi
```

## 🎵 Ovoz fayllari qo'shish

Ovoz eshitish uchun `assets/sounds/` papkasiga 5 ta MP3 fayl qo'ying:
- `eat.mp3` — olma yeganda
- `death.mp3` — o'lim
- `record.mp3` — yangi rekord
- `powerup.mp3` — power-up olganda
- `button.mp3` — tugma bosilganda

Batafsil: [`assets/sounds/README.md`](assets/sounds/README.md)

Bepul manba: [pixabay.com/sound-effects](https://pixabay.com/sound-effects/)

## 🎨 O'zingiz o'zgartirishingiz mumkin

| Nima | Qayerda | Qanday |
|---|---|---|
| Ranglar | `src/theme.js` | `colors` obyektini o'zgartiring |
| Yangi rejim | `src/game/modes.js` | Yangi kalit qo'shing, `ModesScreen.js`ga havola qiling |
| Yangi power-up | `src/game/powerups.js` | Ta'rif + `GameScreen.applyPowerup` ichida ta'sirni yozing |
| Yangi skin | `src/game/skins.js` | Yangi kalit va ranglar |
| Yangi yutuq | `src/game/achievements.js` | `check(stats, gameCtx)` funksiyasi bilan |
| Qiyinlik | `src/screens/GameScreen.js` | `DIFFICULTY_SPEED` obyekti |

## 🛠 Texnologiyalar

- **React Native** 0.81
- **Expo SDK** 54
- **react-native-gesture-handler** — swipe boshqarish
- **@react-native-async-storage/async-storage** — lokal ma'lumot
- **expo-haptics** — vibratsiya
- **expo-av** — ovoz

## 👤 Muallif

**Iqbolshoh Ilhomjonov**
📧 iilhomjonov777@gmail.com
🐙 [github.com/Iqbolshoh](https://github.com/Iqbolshoh)

## 📄 Litsenziya

MIT
