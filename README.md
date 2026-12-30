# 🐍 Snake Pro — React Native Snake Game

![React Native](https://img.shields.io/badge/React_Native-0.81-61DAFB?style=flat-square&logo=react&logoColor=black)
![Expo](https://img.shields.io/badge/Expo_SDK-54-000020?style=flat-square&logo=expo&logoColor=white)
![Platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android-blue?style=flat-square)
![Version](https://img.shields.io/badge/version-1.0.0-green?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

**Snake Pro** is a modern take on the classic Snake game for iPhone and Android, built with **React Native** and **Expo**. Swipe to steer, eat to grow, chain combos for a score multiplier, grab power-ups, unlock achievements and spend the coins you earn on new snake skins. The game has 5 modes, 3 difficulty levels, a per-mode leaderboard and works fully offline.

> The in-game text is in Uzbek.

## 📑 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [How to Play](#-how-to-play)
- [Game Rules in Detail](#-game-rules-in-detail)
- [Getting Started](#️-getting-started)
- [Customize the Game](#-customize-the-game)
- [Project Structure](#-project-structure)
- [Technologies Used](#-technologies-used)
- [Contributing](#-contributing)
- [License](#-license)
- [Connect with Me](#-connect-with-me)

## 🚀 Features

- 🎮 **5 game modes** — Classic, Endless, Time Attack, Obstacles and Zen.
- ⚡ **6 power-ups** — Speed, Slow-mo, Shield, Ghost, Magnet and Shrink.
- 🍎 **3 kinds of food** — apples plus short-lived golden stars and diamonds worth much more.
- 🔥 **Combo system** — eat quickly in a row to multiply your points up to ×8.
- 🏆 **12 achievements** that pay out bonus coins.
- 🛒 **Shop with 6 snake skins**, bought with coins earned in games.
- 🏅 **Leaderboard** — top 10 results for every mode, plus lifetime **statistics**.
- 🎚️ **3 difficulty levels** — Easy, Normal and Hard change the starting speed and the top speed.
- ✨ **Polish** — countdown, screen shake on death, particle bursts, pulsing food, score pop-ups, gradient snake body.
- 🔊 **Sound effects and haptics** — both can be switched off in Settings.
- 👆 **First-run tutorial**, pause menu and a **Share** button for your score.
- 📱 **Safe-area aware** — fits the notch and Dynamic Island; dark theme throughout.
- 💾 **Offline** — progress is saved on the device with AsyncStorage.

## 👀 Screenshots

| Menu | Choose a mode | Gameplay | Obstacles mode |
| :---: | :---: | :---: | :---: |
| <img src="./screenshots/menu.png" width="200" alt="Main menu"> | <img src="./screenshots/modes.png" width="200" alt="Mode selection"> | <img src="./screenshots/gameplay.png" width="200" alt="Gameplay"> | <img src="./screenshots/obstacles.png" width="200" alt="Obstacles mode"> |
| **Game over** | **Achievements** | **Shop** | **Tutorial** |
| <img src="./screenshots/game-over.png" width="200" alt="Game over"> | <img src="./screenshots/achievements.png" width="200" alt="Achievements"> | <img src="./screenshots/shop.png" width="200" alt="Shop"> | <img src="./screenshots/tutorial.png" width="200" alt="Tutorial"> |

## 🕹 How to Play

1. Tap **O'YNASH** (Play) and choose a mode.
2. After the 3-2-1 countdown the snake starts moving.
3. **Swipe** up, down, left or right anywhere on the screen to turn.
4. Eat food to grow and score; avoid walls, rocks and your own tail (depending on the mode).
5. When the game ends, press **Qayta boshlash** (Restart), share your score or go back to the menu.

## 📖 Game Rules in Detail

### 🎮 Modes

| Mode | Walls | Own tail | Special | Points |
| --- | --- | --- | --- | :---: |
| **Classic** | deadly | deadly | — | ×1 |
| **Endless** | wrap around | deadly | — | ×1 |
| **Time Attack** | deadly | deadly | 60-second timer | ×2 |
| **Obstacles** | deadly | deadly | 10 rocks on the board | ×2 |
| **Zen** | wrap around | harmless | you cannot die | ×1 |

### 🍎 Food

| Food | Points | Grows by | Stays on the board |
| --- | :---: | :---: | --- |
| 🍎 Apple | +1 | 1 | until eaten |
| 🌟 Golden star | +5 | 2 | 8 seconds |
| 💎 Diamond | +10 | 3 | 6 seconds |

Every apple you eat has a 25% chance to spawn a bonus star or diamond.

### ⚡ Power-ups

| Power-up | Effect | Duration |
| --- | --- | --- |
| ⚡ Speed | the snake moves faster | 5 s |
| 🐌 Slow-mo | the snake moves slower | 5 s |
| 🛡 Shield | absorbs one crash | until used |
| 👻 Ghost | pass through your own body | 5 s |
| 🧲 Magnet | food is pulled towards the snake | 6 s |
| ✂️ Shrink | instantly cuts the snake to half its length | instant |

### 🔥 Combos, coins and difficulty

- Eat the next food within **2.5 seconds** to raise the combo; the multiplier climbs up to **×8** and resets when you are too slow.
- You get **1 coin for every 10 points**, plus bonus coins for each new achievement.
- The snake speeds up as your score grows. Tick length per difficulty:

| Difficulty | Start | Fastest |
| --- | :---: | :---: |
| Easy | 220 ms | 110 ms |
| Normal | 180 ms | 80 ms |
| Hard | 140 ms | 55 ms |

### 🛒 Skins

| Skin | Price |
| --- | :---: |
| 💚 Classic | free |
| 💛 Gold | 100 coins |
| 🔥 Fire | 150 coins |
| 💎 Neon | 200 coins |
| 👑 Royal | 250 coins |
| 🖥️ Matrix | 300 coins |

## 🛠️ Getting Started

### Requirements

- Node.js **18+** and npm
- The **Expo Go** app on your phone ([App Store](https://apps.apple.com/app/expo-go/id982107779) / [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent))

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Iqbolshoh/react-native-snake-game.git
cd react-native-snake-game
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run it

```bash
npx expo start            # phone and computer on the same Wi-Fi
# or
npx expo start --tunnel   # works across any network
```

A QR code appears in the terminal:

- **iPhone** — scan it with the Camera app.
- **Android** — scan it from Expo Go ("Scan QR code").

Emulators work too: `npm run android` or `npm run ios`.

### 🌐 Try it in a browser (optional)

```bash
npx expo install react-dom react-native-web @expo/metro-runtime
npm run web
```

Swipes work with the mouse: press, drag and release.

## 🎨 Customize the Game

| What | Where | How |
| --- | --- | --- |
| Colours | `src/theme.js` | edit the `colors` object |
| A new mode | `src/game/modes.js` | add a key to `MODE_CONFIG` and list it in `ModesScreen.js` |
| A new power-up | `src/game/powerups.js` | describe it, then apply its effect in `GameScreen.js` |
| A new skin | `src/game/skins.js` | add an entry with colours and a price |
| A new achievement | `src/game/achievements.js` | add an entry with a `check(stats, gameCtx)` function |
| Speed | `src/screens/GameScreen.js` | the `DIFFICULTY_SPEED` object |
| Sounds | `assets/sounds/` | replace the WAV files, or drop in MP3s with the same names (MP3 wins) |

## 📂 Project Structure

```
react-native-snake-game/
├── App.js                  # Screen router and app setup
├── app.json                # Expo config (name, icons, splash)
├── assets/
│   ├── icon.png, splash-icon.png, adaptive-icon.png
│   └── sounds/             # eat, death, record, powerup, button (.wav)
├── screenshots/            # Images used in this README
└── src/
    ├── theme.js            # Design tokens
    ├── storage.js          # AsyncStorage helpers (scores, coins, settings)
    ├── sound.js            # Sound manager (expo-audio)
    ├── haptics.js          # Vibration (expo-haptics)
    ├── game/               # modes, foods, powerups, achievements, skins
    ├── screens/            # Menu, Modes, Game, Settings, Stats, Achievements,
    │                       # Leaderboard, Shop, About
    └── components/         # Countdown, PauseMenu, GameOverModal, TutorialOverlay,
                            # ScorePopup, ParticleBurst, BoardGrid, FoodItem,
                            # EffectsBar, ComboBadge
```

## 🖥 Technologies Used

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

- **react-native-gesture-handler** — swipe controls
- **@react-native-async-storage/async-storage** — local saves
- **expo-audio** — sound effects
- **expo-haptics** — vibration
- **react-native-safe-area-context** — notch-safe layout

## 🤝 Contributing

Contributions are welcome! Some ideas:

- an English language option;
- online leaderboards;
- new modes and power-ups.

1. Fork the repository.
2. Create a branch: `git checkout -b feature/my-idea`.
3. Commit your changes: `git commit -m "Add my idea"`.
4. Push the branch and open a pull request.

## 📜 License

This project is open-source and available under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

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
