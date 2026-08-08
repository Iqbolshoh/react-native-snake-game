import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Animated,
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
  while (true) {
    const c = {
      x: Math.floor(Math.random() * COLS),
      y: Math.floor(Math.random() * ROWS),
    };
    if (!exclude.some((e) => e.x === c.x && e.y === c.y)) return c;
  }
}

export default function GameScreen({ mode = 'classic', onExit }) {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 12, y: 12 });
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [paused, setPaused] = useState(false);
  const [countdown, setCountdown] = useState(true);
  const [popups, setPopups] = useState([]);
  const [difficulty, setDifficulty] = useState('normal');

  const dirRef = useRef(DIRS.RIGHT);
  const nextDirRef = useRef(DIRS.RIGHT);
  const startTimeRef = useRef(Date.now());
  const isRecordRef = useRef(false);

  const speedCfg = DIFFICULTY_SPEED[difficulty];
  const speed = Math.max(speedCfg.min, speedCfg.start - score * 3);

  // Boshlang'ich yuklash
  useEffect(() => {
    (async () => {
      const s = await getSettings();
      setDifficulty(s.difficulty);
      haptics.setHapticsEnabled(s.haptics);
      setBest(await getBest());
    })();
  }, []);

  // Score o'zgarganda best'ni yangilash
  useEffect(() => {
    if (score > best) {
      if (!isRecordRef.current && score > 0) {
        isRecordRef.current = true;
      }
      setBest(score);
      saveBest(score);
    }
  }, [score]);

  // Game loop
  useEffect(() => {
    if (gameOver || paused || countdown) return;
    const id = setInterval(tick, speed);
    return () => clearInterval(id);
  }, [gameOver, paused, countdown, food, speed, mode]);

  const tick = useCallback(() => {
    setSnake((prev) => {
      dirRef.current = nextDirRef.current;
      const head = prev[0];
      let nx = head.x + dirRef.current.x;
      let ny = head.y + dirRef.current.y;

      // Endless rejim: chetdan chiqib qaytadan kiradi
      if (mode === 'endless') {
        if (nx < 0) nx = COLS - 1;
        if (nx >= COLS) nx = 0;
        if (ny < 0) ny = ROWS - 1;
        if (ny >= ROWS) ny = 0;
      } else {
        // Devorga urilish
        if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) {
          endGame();
          return prev;
        }
      }

      const newHead = { x: nx, y: ny };

      // O'ziga urilish (zen'da yo'q)
      if (
        mode !== 'zen' &&
        prev.some((s) => s.x === newHead.x && s.y === newHead.y)
      ) {
        endGame();
        return prev;
      }

      const ate = newHead.x === food.x && newHead.y === food.y;
      const newSnake = [newHead, ...prev];
      if (!ate) newSnake.pop();
      else {
        haptics.eat();
        setScore((s) => s + 1);
        setFood(randCell(newSnake));
        // Score popup ovqat joyida chiqadi
        const px = BOARD_PADDING + food.x * CELL + CELL / 2;
        const py = BOARD_PADDING + food.y * CELL + CELL / 2;
        const id = Date.now() + Math.random();
        setPopups((p) => [...p, { id, x: px, y: py, value: '+1' }]);
      }
      return newSnake;
    });
  }, [mode, food]);

  const endGame = () => {
    haptics.death();
    if (isRecordRef.current) haptics.record();
    setGameOver(true);
    const durationMs = Date.now() - startTimeRef.current;
    updateStats({
      gamesPlayed: 1,
      totalApples: score,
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
    setSnake(INITIAL_SNAKE);
    setFood(randCell(INITIAL_SNAKE));
    setScore(0);
    setGameOver(false);
    setPaused(false);
    setCountdown(true);
    setPopups([]);
    isRecordRef.current = false;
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
          <View style={styles.scoreBox}>
            <Text style={styles.scoreLabel}>BEST</Text>
            <Text style={[styles.scoreVal, { color: colors.gold }]}>
              {best}
            </Text>
          </View>
        </View>

        <View style={styles.iconBtn}>
          <Text style={styles.modeTag}>{mode.toUpperCase()}</Text>
        </View>
      </View>

      <GestureDetector gesture={pan}>
        <View style={styles.board}>
          <View
            style={[
              styles.food,
              {
                left: BOARD_PADDING + food.x * CELL,
                top: BOARD_PADDING + food.y * CELL,
              },
            ]}
          />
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
        Boshqarish uchun ekranda swipe qiling ⬆️ ⬇️ ⬅️ ➡️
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
          apples={score}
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
  hint: {
    color: colors.textMute,
    fontSize: 13,
    marginTop: spacing.md,
  },
});
