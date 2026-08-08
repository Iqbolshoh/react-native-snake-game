import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import {
  Animated,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  GestureDetector,
  Gesture,
} from 'react-native-gesture-handler';
import { colors, radius, spacing } from '../theme';
import * as haptics from '../haptics';
import * as sound from '../sound';
import {
  getBest,
  saveBest,
  updateStats,
  getSettings,
  getUnlockedAchievements,
  unlockAchievements,
  addCoins,
  addToLeaderboard,
  getActiveSkin,
} from '../storage';
import { MODE_CONFIG, generateObstacles } from '../game/modes';
import { evaluate as evalAch } from '../game/achievements';
import { getSkin } from '../game/skins';
import ComboBadge from '../components/ComboBadge';
import { FOOD_TYPES, pickBonusFoodType } from '../game/foods';
import {
  POWERUP_TYPES,
  createEmptyEffects,
  isActive,
  pickRandomPowerup,
} from '../game/powerups';
import Countdown from '../components/Countdown';
import PauseMenu from '../components/PauseMenu';
import GameOverModal from '../components/GameOverModal';
import ScorePopup from '../components/ScorePopup';
import EffectsBar from '../components/EffectsBar';
import ParticleBurst from '../components/ParticleBurst';
import BoardGrid from '../components/BoardGrid';
import FoodItem from '../components/FoodItem';

// --- Konstantalar ---
const COLS = 17;
const ROWS = 24;
const { width: SCREEN_W } = Dimensions.get('window');
const BOARD_PADDING = 12;
const BOARD_SIZE = SCREEN_W - 32;
const CELL = (BOARD_SIZE - BOARD_PADDING * 2) / COLS;
const BOARD_HEIGHT = CELL * ROWS + BOARD_PADDING * 2;

const DIRS = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

const INITIAL_SNAKE = [
  { x: 8, y: 12 },
  { x: 7, y: 12 },
  { x: 6, y: 12 },
];

const DIFFICULTY_SPEED = {
  easy: { start: 220, min: 110 },
  normal: { start: 180, min: 80 },
  hard: { start: 140, min: 55 },
};

// Bonus food spawn shansi (har olma yeyilganda tekshiriladi)
const BONUS_FOOD_CHANCE = 0.25;   // 25%
// Power-up spawn shansi (har olma yeyilganda)
const POWERUP_CHANCE = 0.18;      // 18%
// Kombo: navbatdagi olma bu vaqt ichida yeyilsa multiplier oshadi
const COMBO_WINDOW_MS = 2500;
const MAX_COMBO = 8;

// --- Yordamchi funksiyalar ---
// Ikki hex rangni t (0..1) bo'yicha aralashtiradi
function blend(a, b, t) {
  const pa = hexToRgb(a);
  const pb = hexToRgb(b);
  const r = Math.round(pa.r + (pb.r - pa.r) * t);
  const g = Math.round(pa.g + (pb.g - pa.g) * t);
  const bl = Math.round(pa.b + (pb.b - pa.b) * t);
  return `rgb(${r},${g},${bl})`;
}
function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return {
    r: parseInt(h.substring(0, 2), 16),
    g: parseInt(h.substring(2, 4), 16),
    b: parseInt(h.substring(4, 6), 16),
  };
}

function randCell(exclude = []) {
  const banned = new Set(exclude.map((c) => `${c.x},${c.y}`));
  for (let attempts = 0; attempts < 500; attempts++) {
    const c = {
      x: Math.floor(Math.random() * COLS),
      y: Math.floor(Math.random() * ROWS),
    };
    if (!banned.has(`${c.x},${c.y}`)) return c;
  }
  return { x: 0, y: 0 };
}

// Magnet effekti: eng yaqin ovqatga bir katak "tortish"
function stepToward(pos, targetHead) {
  const dx = Math.sign(targetHead.x - pos.x);
  const dy = Math.sign(targetHead.y - pos.y);
  // Tasodifiy tanlash: gorizontalmi yoki vertikalmi (ikkalasidan biri)
  if (Math.abs(targetHead.x - pos.x) > Math.abs(targetHead.y - pos.y)) {
    return { x: pos.x + dx, y: pos.y };
  }
  return { x: pos.x, y: pos.y + dy };
}

export default function GameScreen({ mode = 'classic', onExit }) {
  const cfg = MODE_CONFIG[mode] || MODE_CONFIG.classic;

  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [obstacles, setObstacles] = useState(() =>
    generateObstacles(mode, COLS, ROWS, INITIAL_SNAKE),
  );
  // Ovqatlar ro'yxati (asosiy + bonus)
  const [foods, setFoods] = useState(() => [
    {
      id: 'main',
      type: 'apple',
      ...randCell([...INITIAL_SNAKE, ...generateObstacles(mode, COLS, ROWS, INITIAL_SNAKE)]),
      expiresAt: 0,
    },
  ]);
  // Maydondagi power-up'lar
  const [powerups, setPowerups] = useState([]);
  // Aktiv effektlar
  const [effects, setEffects] = useState(createEmptyEffects());
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [paused, setPaused] = useState(false);
  const [countdown, setCountdown] = useState(true);
  const [popups, setPopups] = useState([]);
  const [bursts, setBursts] = useState([]);
  const [difficulty, setDifficulty] = useState('normal');
  const [timeLeft, setTimeLeft] = useState(cfg.timeLimitSec);
  const [now, setNow] = useState(Date.now());
  const [skin, setSkin] = useState(getSkin('classic'));

  const dirRef = useRef(DIRS.RIGHT);
  const nextDirRef = useRef(DIRS.RIGHT);
  const startTimeRef = useRef(Date.now());
  const isRecordRef = useRef(false);
  const applesRef = useRef(0);
  const shakeAnim = useRef(new Animated.Value(0)).current;

  // Kombo tizimi
  const [combo, setCombo] = useState(1);
  const lastEatRef = useRef(0);
  const comboMaxRef = useRef(1);
  const powerupsUsedRef = useRef(0);

  const speedCfg = DIFFICULTY_SPEED[difficulty];
  let speed = Math.max(speedCfg.min, speedCfg.start - score * 3);
  if (isActive(effects, 'speed', now)) speed *= POWERUP_TYPES.speed.speedMult;
  if (isActive(effects, 'slow', now)) speed *= POWERUP_TYPES.slow.speedMult;

  const obstacleSet = useMemo(
    () => new Set(obstacles.map((o) => `${o.x},${o.y}`)),
    [obstacles],
  );

  // Now taymer (effektlar UI'sini yangilash uchun)
  useEffect(() => {
    if (paused || gameOver || countdown) return;
    const id = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(id);
  }, [paused, gameOver, countdown]);

  // Kombo timer — oxirgi olma yeyilganidan beri COMBO_WINDOW_MS o'tsa reset
  useEffect(() => {
    if (combo <= 1) return;
    if (paused || gameOver || countdown) return;
    if (now - lastEatRef.current > COMBO_WINDOW_MS) {
      setCombo(1);
    }
  }, [now, combo, paused, gameOver, countdown]);

  // Sozlamalarni o'qish
  useEffect(() => {
    (async () => {
      const s = await getSettings();
      setDifficulty(s.difficulty);
      haptics.setHapticsEnabled(s.haptics);
      sound.setSoundEnabled(s.sound);
      setBest(await getBest());
      const skinId = await getActiveSkin();
      setSkin(getSkin(skinId));
    })();
  }, []);

  // Rekord
  useEffect(() => {
    if (score > best) {
      if (!isRecordRef.current && score > 0) isRecordRef.current = true;
      setBest(score);
      saveBest(score);
    }
  }, [score]);

  // Game loop
  useEffect(() => {
    if (gameOver || paused || countdown) return;
    const id = setInterval(tick, speed);
    return () => clearInterval(id);
  }, [gameOver, paused, countdown, foods, powerups, speed, mode, obstacles, effects]);

  // Time Attack taymer
  useEffect(() => {
    if (cfg.timeLimitSec === 0) return;
    if (gameOver || paused || countdown) return;
    if (timeLeft <= 0) {
      endGame();
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timeLeft, paused, countdown, gameOver, cfg.timeLimitSec]);

  // Bonus foodlarni TTL bo'yicha tozalash + magnet harakati
  // MUHIM: agar hech nima o'zgarmasa AYNAN o'sha reference'ni qaytarish kerak,
  // aks holda foods deps'da bo'lgan game loop effect'i har 100ms'da qayta ishga
  // tushib, tick hech qachon fire bo'lolmaydi (ilon qimirlamaydi).
  useEffect(() => {
    if (paused || gameOver || countdown) return;
    const nowMs = Date.now();

    setFoods((prev) => {
      const filtered = prev.filter((f) => f.expiresAt === 0 || f.expiresAt > nowMs);
      return filtered.length === prev.length ? prev : filtered;
    });
    setPowerups((prev) => {
      const filtered = prev.filter((p) => p.expiresAt > nowMs);
      return filtered.length === prev.length ? prev : filtered;
    });

    // Magnit ta'siri: bonus ovqatlar boshga 1 katak yaqinlashadi
    if (isActive(effects, 'magnet', now) && snake[0]) {
      setFoods((prev) => {
        let changed = false;
        const next = prev.map((f) => {
          if (f.type === 'apple') return f;
          const np = stepToward(f, snake[0]);
          if (
            np.x < 0 || np.x >= COLS || np.y < 0 || np.y >= ROWS ||
            obstacleSet.has(`${np.x},${np.y}`) ||
            (np.x === f.x && np.y === f.y)
          ) return f;
          changed = true;
          return { ...f, ...np };
        });
        return changed ? next : prev;
      });
    }
  }, [now]);

  const spawnBonusFood = (banned) => {
    const type = pickBonusFoodType();
    const cell = randCell(banned);
    return {
      id: 'bonus-' + Date.now(),
      type,
      ...cell,
      expiresAt: Date.now() + FOOD_TYPES[type].ttl,
    };
  };

  const spawnPowerup = (banned) => {
    const type = pickRandomPowerup();
    return {
      id: 'pu-' + Date.now(),
      type,
      ...randCell(banned),
      expiresAt: Date.now() + 8000, // maydonda 8s turadi
    };
  };

  const tick = useCallback(() => {
    setSnake((prev) => {
      dirRef.current = nextDirRef.current;
      const head = prev[0];
      let nx = head.x + dirRef.current.x;
      let ny = head.y + dirRef.current.y;

      if (cfg.wrapEdges) {
        if (nx < 0) nx = COLS - 1;
        if (nx >= COLS) nx = 0;
        if (ny < 0) ny = ROWS - 1;
        if (ny >= ROWS) ny = 0;
      } else if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) {
        return handleCollision(prev);
      }

      const newHead = { x: nx, y: ny };

      if (obstacleSet.has(`${nx},${ny}`)) {
        return handleCollision(prev);
      }

      // O'ziga urilish (ghost aktiv bo'lsa e'tibor bermaydi)
      const selfHit =
        cfg.dieOnSelf &&
        !isActive(effects, 'ghost', now) &&
        prev.some((s) => s.x === nx && s.y === ny);
      if (selfHit) return handleCollision(prev);

      // Ovqat tekshirish
      const eatenFood = foods.find((f) => f.x === nx && f.y === ny);
      // Power-up tekshirish
      const eatenPU = powerups.find((p) => p.x === nx && p.y === ny);

      let growBy = 0;
      const newSnake = [newHead, ...prev];

      if (eatenFood) {
        const info = FOOD_TYPES[eatenFood.type];
        haptics.eat();
        sound.eat();
        applesRef.current += 1;

        // --- Kombo hisoblash ---
        const nowMs = Date.now();
        const withinWindow = nowMs - lastEatRef.current <= COMBO_WINDOW_MS;
        lastEatRef.current = nowMs;
        let nextCombo = 1;
        setCombo((prev) => {
          nextCombo = withinWindow ? Math.min(MAX_COMBO, prev + 1) : 1;
          if (nextCombo > comboMaxRef.current) comboMaxRef.current = nextCombo;
          return nextCombo;
        });

        const gained = info.score * cfg.scoreMultiplier * nextCombo;
        setScore((s) => s + gained);
        growBy = info.growBy;

        // popup + particle burst
        const px = BOARD_PADDING + eatenFood.x * CELL + CELL / 2;
        const py = BOARD_PADDING + eatenFood.y * CELL + CELL / 2;
        const popupId = Date.now() + Math.random();
        setPopups((p) => [
          ...p,
          {
            id: popupId,
            x: px,
            y: py,
            value: `+${gained}`,
            color: info.color,
          },
        ]);
        setBursts((b) => [
          ...b,
          {
            id: 'b-' + popupId,
            x: px,
            y: py,
            color: info.color,
            count: eatenFood.type === 'apple' ? 6 : 10,
          },
        ]);

        // Ovqatlarni yangilash
        setFoods((prev) => {
          let updated = prev.filter((f) => f.id !== eatenFood.id);
          // Asosiy olma yeyilsa — yangisi tug'iladi
          if (eatenFood.id === 'main') {
            const banned = [...newSnake, ...obstacles, ...powerups, ...updated];
            updated.push({
              id: 'main',
              type: 'apple',
              ...randCell(banned),
              expiresAt: 0,
            });
          }
          // Bonus food spawn (kam ehtimol)
          if (
            Math.random() < BONUS_FOOD_CHANCE &&
            !updated.some((f) => f.type !== 'apple')
          ) {
            const banned = [...newSnake, ...obstacles, ...powerups, ...updated];
            updated.push(spawnBonusFood(banned));
          }
          return updated;
        });

        // Power-up spawn
        if (Math.random() < POWERUP_CHANCE && powerups.length === 0) {
          setPowerups((prev) => {
            const banned = [...newSnake, ...obstacles, ...foods, ...prev];
            return [...prev, spawnPowerup(banned)];
          });
        }
      }

      if (eatenPU) {
        applyPowerup(eatenPU.type);
        setPowerups((prev) => prev.filter((p) => p.id !== eatenPU.id));
      }

      // Growth: normalda faqat asosiy olma yesa. Growth bilan tail'ni hisoblash:
      // newSnake allaqachon 1 dona uzun bo'ldi (headni qo'shdik).
      // Agar hech narsa yemasa yoki growBy=0, tail'ni tashlaymiz.
      // Agar growBy>0 bo'lsa, tailni saqlaymiz (bir marta o'sish),
      // qolgan (growBy-1) ta o'sish keyingi tick'larda amalga oshirilishi kerak.
      // Hozircha soddalik uchun: butun growBy'ni hozir olamiz — bir necha
      // segment darrov qo'shiladi (bosh joyida turadi, o'sish tail'da).
      if (growBy === 0) {
        newSnake.pop();
      } else {
        // Extra o'sish uchun tail'ni bir nechta marta takrorlaymiz
        const tail = newSnake[newSnake.length - 1];
        for (let i = 1; i < growBy; i++) newSnake.push({ ...tail });
      }
      return newSnake;
    });
  }, [mode, foods, powerups, obstacles, obstacleSet, cfg, effects, now]);

  // Qalqon aktiv bo'lsa — birinchi urilishni yutadi
  const handleCollision = (prev) => {
    if (effects.shield) {
      setEffects((e) => ({ ...e, shield: false }));
      haptics.tap();
      return prev; // ilon joyidan qimirlamaydi
    }
    endGame();
    return prev;
  };

  const applyPowerup = (type) => {
    haptics.eat();
    sound.powerup();
    powerupsUsedRef.current += 1;
    const info = POWERUP_TYPES[type];
    const px = BOARD_PADDING + (powerups[0]?.x ?? 0) * CELL + CELL / 2;
    const py = BOARD_PADDING + (powerups[0]?.y ?? 0) * CELL + CELL / 2;
    setPopups((p) => [
      ...p,
      {
        id: Date.now() + Math.random(),
        x: px,
        y: py,
        value: info.label,
        color: info.color,
      },
    ]);

    setEffects((prev) => {
      const next = { ...prev };
      const nowMs = Date.now();
      switch (type) {
        case 'speed':
          next.speedUntil = nowMs + info.duration;
          next.slowUntil = 0;
          break;
        case 'slow':
          next.slowUntil = nowMs + info.duration;
          next.speedUntil = 0;
          break;
        case 'shield':
          next.shield = true;
          break;
        case 'ghost':
          next.ghostUntil = nowMs + info.duration;
          break;
        case 'magnet':
          next.magnetUntil = nowMs + info.duration;
          break;
        case 'shrink':
          // Ilonni yarim uzunligiga tushirish (kamida 3 segment qoladi)
          setSnake((s) => {
            const half = Math.max(3, Math.floor(s.length / 2));
            return s.slice(0, half);
          });
          break;
        default:
          break;
      }
      return next;
    });
  };

  const endGame = async () => {
    haptics.death();
    sound.death();
    if (isRecordRef.current) {
      haptics.record();
      sound.record();
    }
    // Screen shake animatsiyasi
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 12, duration: 40, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -12, duration: 40, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 10, duration: 40, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 40, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 6, duration: 40, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
    ]).start();
    setGameOver(true);

    const durationMs = Date.now() - startTimeRef.current;
    const newStats = await updateStats({
      gamesPlayed: 1,
      totalApples: applesRef.current,
      totalDeaths: 1,
      totalPlayTimeMs: durationMs,
    });

    // Leaderboard (score > 0 bo'lsagina)
    if (score > 0) {
      await addToLeaderboard(mode, { score, apples: applesRef.current });
    }

    // Baseline coins: 1 coin har 10 ochkoga
    const baseCoins = Math.floor(score / 10);
    if (baseCoins > 0) await addCoins(baseCoins);

    // Achievements
    const unlockedIds = await getUnlockedAchievements();
    const gameCtx = {
      score,
      apples: applesRef.current,
      mode,
      comboMax: comboMaxRef.current,
      powerupsUsed: powerupsUsedRef.current,
      timeAliveMs: durationMs,
    };
    const newly = evalAch(newStats || {}, gameCtx, unlockedIds);
    if (newly.length > 0) {
      await unlockAchievements(newly.map((a) => a.id));
      const bonusCoins = newly.reduce((s, a) => s + a.coins, 0);
      if (bonusCoins > 0) await addCoins(bonusCoins);
    }
  };

  const removeBurst = (id) => {
    setBursts((b) => b.filter((bb) => bb.id !== id));
  };

  const changeDir = useCallback((newDir) => {
    const cur = dirRef.current;
    if (cur.x + newDir.x === 0 && cur.y + newDir.y === 0) return;
    nextDirRef.current = newDir;
  }, []);

  const pan = Gesture.Pan()
    .minDistance(20)
    .onEnd((e) => {
      const { translationX: dx, translationY: dy } = e;
      if (Math.abs(dx) > Math.abs(dy)) {
        changeDir(dx > 0 ? DIRS.RIGHT : DIRS.LEFT);
      } else {
        changeDir(dy > 0 ? DIRS.DOWN : DIRS.UP);
      }
    })
    .runOnJS(true);

  const restart = () => {
    const newObstacles = generateObstacles(mode, COLS, ROWS, INITIAL_SNAKE);
    setSnake(INITIAL_SNAKE);
    setObstacles(newObstacles);
    setFoods([
      {
        id: 'main',
        type: 'apple',
        ...randCell([...INITIAL_SNAKE, ...newObstacles]),
        expiresAt: 0,
      },
    ]);
    setPowerups([]);
    setEffects(createEmptyEffects());
    setScore(0);
    setGameOver(false);
    setPaused(false);
    setCountdown(true);
    setPopups([]);
    setTimeLeft(cfg.timeLimitSec);
    setCombo(1);
    isRecordRef.current = false;
    applesRef.current = 0;
    comboMaxRef.current = 1;
    powerupsUsedRef.current = 0;
    lastEatRef.current = 0;
    startTimeRef.current = Date.now();
    dirRef.current = DIRS.RIGHT;
    nextDirRef.current = DIRS.RIGHT;
  };

  const removePopup = (id) => {
    setPopups((p) => p.filter((pp) => pp.id !== id));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            haptics.tap();
            setPaused(true);
          }}
          style={styles.iconBtn}
        >
          <Text style={styles.iconBtnText}>⏸</Text>
        </TouchableOpacity>

        <View style={styles.scoreRow}>
          <View style={styles.scoreBox}>
            <Text style={styles.scoreLabel}>SCORE</Text>
            <Text style={styles.scoreVal}>{score}</Text>
          </View>
          {cfg.timeLimitSec > 0 ? (
            <View style={styles.scoreBox}>
              <Text style={styles.scoreLabel}>TIME</Text>
              <Text
                style={[
                  styles.scoreVal,
                  timeLeft <= 10 && { color: colors.danger },
                ]}
              >
                {timeLeft}s
              </Text>
            </View>
          ) : (
            <View style={styles.scoreBox}>
              <Text style={styles.scoreLabel}>BEST</Text>
              <Text style={[styles.scoreVal, { color: colors.gold }]}>
                {best}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.iconBtn}>
          <Text style={styles.modeTag}>{cfg.label.toUpperCase()}</Text>
        </View>
      </View>

      <EffectsBar effects={effects} now={now} />

      <ComboBadge multiplier={combo} />

      <GestureDetector gesture={pan}>
        <Animated.View
          style={[
            styles.board,
            { marginTop: spacing.sm, transform: [{ translateX: shakeAnim }] },
          ]}
        >
          {/* Grid fon */}
          <BoardGrid cols={COLS} rows={ROWS} cell={CELL} padding={BOARD_PADDING} />

          {obstacles.map((o, i) => (
            <View
              key={`ob-${i}`}
              style={[
                styles.obstacle,
                {
                  left: BOARD_PADDING + o.x * CELL,
                  top: BOARD_PADDING + o.y * CELL,
                },
              ]}
            />
          ))}

          {/* Barcha ovqatlar (pulsatsiya bilan) */}
          {foods.map((f) => (
            <FoodItem
              key={f.id}
              food={f}
              cell={CELL}
              padding={BOARD_PADDING}
              now={now}
            />
          ))}

          {/* Power-up'lar */}
          {powerups.map((p) => {
            const info = POWERUP_TYPES[p.type];
            return (
              <View
                key={p.id}
                style={[
                  styles.powerup,
                  {
                    left: BOARD_PADDING + p.x * CELL,
                    top: BOARD_PADDING + p.y * CELL,
                    borderColor: info.color,
                  },
                ]}
              >
                <Text style={styles.powerupText}>{info.emoji}</Text>
              </View>
            );
          })}

          {/* Ilon — gradient (bosh yorqin, dumga qarab qorayadi) */}
          {snake.map((seg, i) => {
            const ghost = isActive(effects, 'ghost', now);
            // Gradient: 0 (bosh) → 1 (dum). Ranglararо interpolatsiya.
            const t = Math.min(1, i / Math.max(8, snake.length - 1));
            const shade = 1 - t * 0.55; // 1.0 → 0.45
            const bg = i === 0 ? skin.head : blend(skin.body, skin.tail, t * 0.7);
            const opacity = (ghost ? 0.45 : 1) * shade;
            return (
              <View
                key={i}
                style={[
                  styles.segment,
                  {
                    left: BOARD_PADDING + seg.x * CELL,
                    top: BOARD_PADDING + seg.y * CELL,
                    backgroundColor: bg,
                    opacity,
                  },
                  i === 0 && styles.head,
                  effects.shield && i === 0 && styles.headShield,
                ]}
              />
            );
          })}

          {popups.map((p) => (
            <ScorePopup
              key={p.id}
              x={p.x}
              y={p.y}
              value={p.value}
              color={p.color}
              onDone={() => removePopup(p.id)}
            />
          ))}

          {bursts.map((b) => (
            <ParticleBurst
              key={b.id}
              x={b.x}
              y={b.y}
              color={b.color}
              count={b.count}
              onDone={() => removeBurst(b.id)}
            />
          ))}
        </Animated.View>
      </GestureDetector>

      <Text style={styles.hint}>
        Swipe qiling ⬆️ ⬇️ ⬅️ ➡️
        {cfg.scoreMultiplier > 1 && `  •  ×${cfg.scoreMultiplier} bonus`}
      </Text>

      {countdown && <Countdown onDone={() => setCountdown(false)} />}

      {paused && !gameOver && (
        <PauseMenu
          onResume={() => setPaused(false)}
          onRestart={restart}
          onMenu={onExit}
        />
      )}

      {gameOver && (
        <GameOverModal
          score={score}
          best={best}
          apples={applesRef.current}
          isRecord={isRecordRef.current}
          onRestart={restart}
          onMenu={onExit}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    paddingTop: spacing.md,
  },
  header: {
    width: SCREEN_W - 32,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  iconBtn: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnText: {
    fontSize: 20,
    color: colors.text,
  },
  modeTag: {
    color: colors.primary,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
    textAlign: 'center',
  },
  scoreRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    flex: 1,
  },
  scoreBox: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  scoreLabel: {
    color: colors.textDim,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  scoreVal: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
  },
  board: {
    width: BOARD_SIZE,
    height: BOARD_HEIGHT,
    backgroundColor: colors.bgDeep,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderColor: colors.primary,
    position: 'relative',
    overflow: 'hidden',
  },
  segment: {
    position: 'absolute',
    width: CELL - 1,
    height: CELL - 1,
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  head: {
    backgroundColor: colors.primaryLight,
    shadowColor: colors.primaryLight,
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  headShield: {
    borderWidth: 2,
    borderColor: '#3b82f6',
    shadowColor: '#3b82f6',
    shadowOpacity: 0.9,
    shadowRadius: 8,
  },
  foodBase: {
    position: 'absolute',
    width: CELL - 1,
    height: CELL - 1,
    borderRadius: CELL / 2,
    shadowOpacity: 0.9,
  },
  obstacle: {
    position: 'absolute',
    width: CELL - 1,
    height: CELL - 1,
    backgroundColor: '#475569',
    borderColor: '#64748b',
    borderWidth: 1,
    borderRadius: 2,
  },
  powerup: {
    position: 'absolute',
    width: CELL - 1,
    height: CELL - 1,
    borderWidth: 2,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(15,23,42,0.9)',
  },
  powerupText: {
    fontSize: CELL * 0.7,
  },
  hint: {
    color: colors.textMute,
    fontSize: 13,
    marginTop: spacing.md,
  },
});
