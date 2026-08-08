import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import {
  Dimensions,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  GestureDetector,
  Gesture,
} from 'react-native-gesture-handler';
import { colors, radius, spacing, typography } from '../theme';
import * as haptics from '../haptics';
import { getBest, saveBest, updateStats, getSettings } from '../storage';
import { MODE_CONFIG, generateObstacles } from '../game/modes';
import Countdown from '../components/Countdown';
import PauseMenu from '../components/PauseMenu';
import GameOverModal from '../components/GameOverModal';
import ScorePopup from '../components/ScorePopup';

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

// --- Yordamchi funksiyalar ---
function randCell(exclude = []) {
  const banned = new Set(exclude.map((c) => `${c.x},${c.y}`));
  let attempts = 0;
  while (attempts < 500) {
    const c = {
      x: Math.floor(Math.random() * COLS),
      y: Math.floor(Math.random() * ROWS),
    };
    if (!banned.has(`${c.x},${c.y}`)) return c;
    attempts++;
  }
  // Fallback — juda kam ehtimol
  return { x: 0, y: 0 };
}

export default function GameScreen({ mode = 'classic', onExit }) {
  const cfg = MODE_CONFIG[mode] || MODE_CONFIG.classic;

  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [obstacles, setObstacles] = useState(() =>
    generateObstacles(mode, COLS, ROWS, INITIAL_SNAKE),
  );
  const [food, setFood] = useState(() =>
    randCell([...INITIAL_SNAKE, ...generateObstacles(mode, COLS, ROWS, INITIAL_SNAKE)]),
  );
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [paused, setPaused] = useState(false);
  const [countdown, setCountdown] = useState(true);
  const [popups, setPopups] = useState([]);
  const [difficulty, setDifficulty] = useState('normal');
  const [timeLeft, setTimeLeft] = useState(cfg.timeLimitSec);

  const dirRef = useRef(DIRS.RIGHT);
  const nextDirRef = useRef(DIRS.RIGHT);
  const startTimeRef = useRef(Date.now());
  const isRecordRef = useRef(false);
  const applesRef = useRef(0);

  const speedCfg = DIFFICULTY_SPEED[difficulty];
  const speed = Math.max(speedCfg.min, speedCfg.start - score * 3);

  const obstacleSet = useMemo(
    () => new Set(obstacles.map((o) => `${o.x},${o.y}`)),
    [obstacles],
  );

  // Boshlang'ich yuklash
  useEffect(() => {
    (async () => {
      const s = await getSettings();
      setDifficulty(s.difficulty);
      haptics.setHapticsEnabled(s.haptics);
      setBest(await getBest());
    })();
  }, []);

  // Rekord tekshirish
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
  }, [gameOver, paused, countdown, food, speed, mode, obstacles]);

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

  const tick = useCallback(() => {
    setSnake((prev) => {
      dirRef.current = nextDirRef.current;
      const head = prev[0];
      let nx = head.x + dirRef.current.x;
      let ny = head.y + dirRef.current.y;

      // Chetlar bilan ishlash
      if (cfg.wrapEdges) {
        if (nx < 0) nx = COLS - 1;
        if (nx >= COLS) nx = 0;
        if (ny < 0) ny = ROWS - 1;
        if (ny >= ROWS) ny = 0;
      } else if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) {
        endGame();
        return prev;
      }

      const newHead = { x: nx, y: ny };

      // To'siqqa urilish (zen'da ham o'ldiradi)
      if (obstacleSet.has(`${nx},${ny}`)) {
        endGame();
        return prev;
      }

      // O'ziga urilish
      if (cfg.dieOnSelf && prev.some((s) => s.x === nx && s.y === ny)) {
        endGame();
        return prev;
      }

      const ate = newHead.x === food.x && newHead.y === food.y;
      const newSnake = [newHead, ...prev];
      if (!ate) newSnake.pop();
      else {
        haptics.eat();
        applesRef.current += 1;
        setScore((s) => s + 1 * cfg.scoreMultiplier);
        setFood(randCell([...newSnake, ...obstacles]));
        const px = BOARD_PADDING + food.x * CELL + CELL / 2;
        const py = BOARD_PADDING + food.y * CELL + CELL / 2;
        const id = Date.now() + Math.random();
        const value = cfg.scoreMultiplier > 1 ? `+${cfg.scoreMultiplier}` : '+1';
        setPopups((p) => [...p, { id, x: px, y: py, value }]);
      }
      return newSnake;
    });
  }, [mode, food, obstacles, obstacleSet, cfg]);

  const endGame = () => {
    haptics.death();
    if (isRecordRef.current) haptics.record();
    setGameOver(true);
    const durationMs = Date.now() - startTimeRef.current;
    updateStats({
      gamesPlayed: 1,
      totalApples: applesRef.current,
      totalDeaths: 1,
      totalPlayTimeMs: durationMs,
    });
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
    setFood(randCell([...INITIAL_SNAKE, ...newObstacles]));
    setScore(0);
    setGameOver(false);
    setPaused(false);
    setCountdown(true);
    setPopups([]);
    setTimeLeft(cfg.timeLimitSec);
    isRecordRef.current = false;
    applesRef.current = 0;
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

      <GestureDetector gesture={pan}>
        <View style={styles.board}>
          {/* To'siqlar */}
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

          {/* Ovqat */}
          <View
            style={[
              styles.food,
              {
                left: BOARD_PADDING + food.x * CELL,
                top: BOARD_PADDING + food.y * CELL,
              },
            ]}
          />

          {/* Ilon */}
          {snake.map((seg, i) => (
            <View
              key={i}
              style={[
                styles.segment,
                i === 0 && styles.head,
                {
                  left: BOARD_PADDING + seg.x * CELL,
                  top: BOARD_PADDING + seg.y * CELL,
                  opacity: 1 - i * 0.008,
                },
              ]}
            />
          ))}

          {popups.map((p) => (
            <ScorePopup
              key={p.id}
              x={p.x}
              y={p.y}
              value={p.value}
              onDone={() => removePopup(p.id)}
            />
          ))}
        </View>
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
  food: {
    position: 'absolute',
    width: CELL - 1,
    height: CELL - 1,
    backgroundColor: colors.danger,
    borderRadius: CELL / 2,
    shadowColor: colors.danger,
    shadowOpacity: 0.9,
    shadowRadius: 6,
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
  hint: {
    color: colors.textMute,
    fontSize: 13,
    marginTop: spacing.md,
  },
});
