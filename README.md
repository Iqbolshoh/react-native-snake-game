# 🐍 React Native Snake Game — Snake Pro

**Snake Pro** is the classic Snake game rebuilt for phones with **React Native** and **Expo**. 📱 Swipe to steer, eat to grow, chain fast bites into combos, grab power-ups, unlock achievements and spend your coins on new snake skins. Everything runs offline, and your progress is saved on the device. 💾

<p align="left">
  <img src="https://img.shields.io/badge/React_Native-0.81-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React Native 0.81">
  <img src="https://img.shields.io/badge/Expo_SDK-54-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo SDK 54">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Platform-iOS%20%7C%20Android%20%7C%20Web-blue?style=for-the-badge" alt="iOS, Android, Web">
  <img src="https://img.shields.io/badge/UI-Uzbek-0099B5?style=for-the-badge" alt="Uzbek UI">
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="MIT License">
</p>

## 📚 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🕹 How to Play](#-how-to-play)
- [📖 Game Rules](#-game-rules)
- [🚀 Getting Started](#-getting-started)
- [🎨 Customizing the Game](#-customizing-the-game)
- [🗂 Structure](#-structure)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- 🎮 **5 game modes**: Classic, Endless, Time Attack, Obstacles and Zen.
- 🍎 **3 kinds of food**: apples, plus short-lived golden stars and diamonds that are worth much more.
- ⚡ **6 power-ups**: Speed, Slow-mo, Shield, Ghost, Magnet and Shrink, with a live timer bar for each active effect.
- 🔥 **Combo multiplier**: eat again within 2.5 seconds and your points multiply, up to ×8.
- 🏆 **12 achievements** that pay out bonus coins.
- 🛒 **A shop with 6 snake skins**, bought with the coins you earn by playing.
- 🏅 **Top-10 leaderboard per mode** and lifetime **statistics** (games, apples, deaths, play time, average score).
- 🎚 **3 difficulty levels** that change the starting speed and the top speed.
- ✨ **Juicy feedback**: 3-2-1 countdown, gradient snake body, pulsing food, score pop-ups, particle bursts and a screen shake on death.
- 🔊 **Sound effects and haptics**, each with its own switch in Settings.
- 👆 **First-run tutorial**, a pause menu and a **Share** button for your score.
- 📱 **Notch-safe dark UI** built on `react-native-safe-area-context`.
- 💾 **Fully offline**: scores, coins, skins and settings live in AsyncStorage.

## 📸 Screenshots

All screenshots are real captures of the Expo web build at phone size (390 × 844), played by an automated bot.

### 🏠 Start

| First-run tutorial | Main menu | Choose a mode |
| :---: | :---: | :---: |
| <img src="./screenshots/tutorial.png" width="240" alt="First-run tutorial"> | <img src="./screenshots/menu.png" width="240" alt="Main menu"> | <img src="./screenshots/modes.png" width="240" alt="Mode selection"> |

### 🎮 Playing

| Classic with a combo | Obstacles mode | Time Attack |
| :---: | :---: | :---: |
| <img src="./screenshots/gameplay.png" width="240" alt="Classic gameplay with a combo"> | <img src="./screenshots/obstacles.png" width="240" alt="Obstacles mode"> | <img src="./screenshots/time-attack.png" width="240" alt="Time Attack mode"> |

| Zen mode | Pause menu | Game over with a new record |
| :---: | :---: | :---: |
| <img src="./screenshots/zen.png" width="240" alt="Zen mode"> | <img src="./screenshots/pause.png" width="240" alt="Pause menu"> | <img src="./screenshots/game-over.png" width="240" alt="Game over"> |

### 🏆 Progress

| Achievements | Shop | Statistics |
| :---: | :---: | :---: |
| <img src="./screenshots/achievements.png" width="240" alt="Achievements"> | <img src="./screenshots/shop.png" width="240" alt="Skin shop"> | <img src="./screenshots/stats.png" width="240" alt="Statistics"> |

| Leaderboard | Settings | About |
| :---: | :---: | :---: |
| <img src="./screenshots/leaderboard.png" width="240" alt="Leaderboard"> | <img src="./screenshots/settings.png" width="240" alt="Settings"> | <img src="./screenshots/about.png" width="240" alt="About"> |

## 🕹 How to Play

1. ▶️ Tap **ÖYNAŞ** (Play) and pick a mode.
2. ⏱ Wait for the 3-2-1 countdown; then the snake starts moving to the right.
3. 👆 **Swipe** up, down, left or right anywhere on the board to turn. On the web build, press, drag and release the mouse.
4. 🍎 Eat food to grow and score. Avoid walls, rocks and your own tail (depending on the mode).
5. ⏸ Tap the pause button at any time to resume, restart or go back to the menu.
6. 🔄 When the run ends, restart, share your score or return to the menu.

> 🇺🇿 The in-game text is in Uzbek, written in the new Latin alphabet (ö, ğ, ş, ç). The code and this README are in English.

## 📖 Game Rules

### 🎮 Modes

| Mode | Walls | Own tail | Special | Points |
| --- | --- | --- | --- | :---: |
| 🐍 **Classic** | deadly | deadly | none | ×1 |
| ♾️ **Endless** | wrap around | deadly | none | ×1 |
| ⏱ **Time Attack** | deadly | deadly | 60-second timer | ×2 |
| 🧱 **Obstacles** | deadly | deadly | 10 rocks, never near the start | ×2 |
| 🧘 **Zen** | wrap around | harmless | you cannot die | ×1 |

### 🍎 Food

| Food | Points | Grows by | Stays on the board |
| --- | :---: | :---: | --- |
| 🍎 Apple | +1 | 1 | until eaten |
| 🌟 Golden star | +5 | 2 | 8 seconds |
| 💎 Diamond | +10 | 3 | 6 seconds |

Each bite has a **25 %** chance to spawn a bonus food (stars are three times as common as diamonds) and an **18 %** chance to drop a power-up, which stays for 8 seconds.

### ⚡ Power-ups

| Power-up | Effect | Duration |
| --- | --- | --- |
| ⚡ Speed | the snake moves faster | 5 s |
| 🐌 Slow-mo | the snake moves slower | 5 s |
| 🛡 Shield | absorbs one crash | until used |
| 👻 Ghost | pass through your own body | 5 s |
| 🧲 Magnet | bonus food drifts towards the snake | 6 s |
| ✂️ Shrink | cuts the snake to half its length | instant |

### 🔥 Combos, coins and speed

- 🔥 Eat the next food within **2.5 seconds** to raise the combo. The multiplier climbs to **×8** and drops back to ×1 when you are too slow.
- 💰 You earn **1 coin for every 10 points**, plus the bonus coins of every newly unlocked achievement.
- 🏎 The snake speeds up by 3 ms per point until it reaches the top speed of your difficulty:

| Difficulty | Start tick | Fastest tick |
| --- | :---: | :---: |
| 🟢 Easy (Oson) | 220 ms | 110 ms |
| 🟠 Normal (Oddiy) | 180 ms | 80 ms |
| 🔴 Hard (Qiyin) | 140 ms | 55 ms |

### 🛒 Skins

| Skin | Price |
| --- | :---: |
| 💚 Classic | free |
| 💛 Gold | 100 coins |
| 🔥 Fire | 150 coins |
| 💎 Neon | 200 coins |
| 👑 Royal | 250 coins |
| 🖥 Matrix | 300 coins |

## 🚀 Getting Started

### ✅ Requirements

- 🟩 Node.js **18+** and npm
- 📲 The **Expo Go** app on your phone ([App Store](https://apps.apple.com/app/expo-go/id982107779) / [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)), or an Android / iOS emulator

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Iqbolshoh/react-native-snake-game.git
cd react-native-snake-game
```

### 2️⃣ Install the dependencies

```bash
npm install
```

### 3️⃣ Run it

```bash
npx expo start            # phone and computer on the same Wi-Fi
npx expo start --tunnel   # works across any network
```

Scan the QR code from the terminal: with the Camera app on iPhone, or with **Scan QR code** inside Expo Go on Android. Emulators work too: `npm run android` or `npm run ios`.

### 🌐 Run it in a browser (optional)

```bash
npx expo install react-dom react-native-web @expo/metro-runtime
npm run web                          # dev server
npx expo export --platform web       # static build in dist/
```

## 🎨 Customizing the Game

| What | Where | How |
| --- | --- | --- |
| 🎨 Colours | `src/theme.js` | edit the `colors` tokens |
| 🎮 A new mode | `src/game/modes.js` | add a key to `MODE_CONFIG` and list it in `GAME_MODES` (`src/screens/ModesScreen.js`) |
| ⚡ A new power-up | `src/game/powerups.js` | describe it, then apply its effect in `applyPowerup` (`src/screens/GameScreen.js`) |
| 🐍 A new skin | `src/game/skins.js` | add an entry with head, body and tail colours and a price |
| 🏆 A new achievement | `src/game/achievements.js` | add an entry with a `check(stats, gameCtx)` function |
| 🏎 Speed | `src/screens/GameScreen.js` | the `DIFFICULTY_SPEED` table |
| 🔊 Sounds | `assets/sounds/` | replace the WAV files, or add MP3s with the same names (MP3 wins) |

## 🗂 Structure

```
react-native-snake-game/
├── App.js                  # screen router, tutorial gate, settings bootstrap
├── app.json                # Expo config: name, icons, splash, plugins
├── assets/
│   ├── icon.png, splash-icon.png, adaptive-icon.png
│   └── sounds/             # eat, death, record, powerup, button (.wav)
├── screenshots/            # images used in this README
└── src/
    ├── theme.js            # design tokens (colours, spacing, radius, type)
    ├── storage.js          # AsyncStorage: best score, stats, coins, skins, leaderboard
    ├── sound.js            # sound manager (expo-audio)
    ├── haptics.js          # vibration (expo-haptics)
    ├── game/               # modes, foods, power-ups, achievements, skins
    ├── screens/            # Menu, Modes, Game, Settings, Stats, Achievements,
    │                       # Leaderboard, Shop, About
    └── components/         # Countdown, PauseMenu, GameOverModal, TutorialOverlay,
                            # ScorePopup, ParticleBurst, BoardGrid, FoodItem,
                            # EffectsBar, ComboBadge
```

## 🛠 Tech Stack

- ⚛️ **React Native 0.81** with **React 19** and **Expo SDK 54**
- 👆 **react-native-gesture-handler**: swipe controls
- 💾 **@react-native-async-storage/async-storage**: local saves
- 🔊 **expo-audio**: sound effects
- 📳 **expo-haptics**: vibration
- 📐 **react-native-safe-area-context**: notch-safe layout
- 🎞 The built-in **Animated** API for every effect, with no extra animation library

## 🤝 Contributing

Ideas and pull requests are welcome! A few directions:

- 🌍 an English (and Russian) language option;
- ☁️ an online leaderboard;
- 🧩 new modes, power-ups and skins.

1. Fork the repository.
2. Create a branch: `git checkout -b feature/my-idea`.
3. Commit your changes: `git commit -m "feat: add my idea"`.
4. Push the branch and open a pull request.

## 📄 License

This project is open-source under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and talking about tech, business and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
