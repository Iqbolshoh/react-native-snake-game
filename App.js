import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Vibration,
} from 'react-native';
import {
  GestureHandlerRootView,
  GestureDetector,
  Gesture,
} from 'react-native-gesture-handler';

// --- Configuration ---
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

function randFood(snake) {
  while (true) {
    const f = {
      x: Math.floor(Math.random() * COLS),
      y: Math.floor(Math.random() * ROWS),
    };
    if (!snake.some((s) => s.x === f.x && s.y === f.y)) return f;
  }
}

export default function App() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 12, y: 12 });
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [paused, setPaused] = useState(false);

  const dirRef = useRef(DIRS.RIGHT);
  const nextDirRef = useRef(DIRS.RIGHT);
  const speed = Math.max(70, 180 - score * 3); // tezlashadi

  // Game loop
  useEffect(() => {
    if (gameOver || paused) return;
    const id = setInterval(() => {
      setSnake((prev) => {
        dirRef.current = nextDirRef.current;
        const head = prev[0];
        const newHead = {
          x: head.x + dirRef.current.x,
          y: head.y + dirRef.current.y,
        };

        // Devorga urilish
        if (
          newHead.x < 0 ||
          newHead.x >= COLS ||
          newHead.y < 0 ||
          newHead.y >= ROWS
        ) {
          Vibration.vibrate(200);
          setGameOver(true);
          return prev;
        }

        // O'ziga urilish
        if (prev.some((s) => s.x === newHead.x && s.y === newHead.y)) {
          Vibration.vibrate(200);
          setGameOver(true);
          return prev;
        }

        const ate = newHead.x === food.x && newHead.y === food.y;
        const newSnake = [newHead, ...prev];
        if (!ate) newSnake.pop();
        else {
          Vibration.vibrate(20);
          setScore((s) => {
            const ns = s + 1;
            setBest((b) => Math.max(b, ns));
            return ns;
          });
          setFood(randFood(newSnake));
        }
        return newSnake;
      });
    }, speed);
    return () => clearInterval(id);
  }, [gameOver, paused, food, speed]);

  const changeDir = useCallback((newDir) => {
    const cur = dirRef.current;
    // Teskari yo'nalishga o'tish taqiqlangan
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
    setFood(randFood(INITIAL_SNAKE));
    setScore(0);
    setGameOver(false);
    setPaused(false);
    dirRef.current = DIRS.RIGHT;
    nextDirRef.current = DIRS.RIGHT;
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>🐍 Snake</Text>
          <View style={styles.scoreRow}>
            <View style={styles.scoreBox}>
              <Text style={styles.scoreLabel}>SCORE</Text>
              <Text style={styles.scoreVal}>{score}</Text>
            </View>
            <View style={styles.scoreBox}>
              <Text style={styles.scoreLabel}>BEST</Text>
              <Text style={styles.scoreVal}>{best}</Text>
            </View>
          </View>
        </View>

        <GestureDetector gesture={pan}>
          <View style={styles.board}>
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

            {gameOver && (
              <View style={styles.overlay}>
                <Text style={styles.overText}>💀 Game Over</Text>
                <Text style={styles.overSub}>Score: {score}</Text>
                <TouchableOpacity style={styles.btn} onPress={restart}>
                  <Text style={styles.btnText}>Qayta boshlash</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </GestureDetector>

        <Text style={styles.hint}>
          Boshqarish uchun ekranda swipe qiling ⬆️ ⬇️ ⬅️ ➡️
        </Text>

        <View style={styles.controls}>
          <TouchableOpacity
            style={styles.ctrlBtn}
            onPress={() => setPaused((p) => !p)}
            disabled={gameOver}
          >
            <Text style={styles.ctrlText}>
              {paused ? '▶️ Davom' : '⏸ Pauza'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.ctrlBtn} onPress={restart}>
            <Text style={styles.ctrlText}>🔄 Qayta</Text>
          </TouchableOpacity>
        </View>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    paddingTop: 60,
  },
  header: {
    width: SCREEN_W - 32,
    marginBottom: 16,
  },
  title: {
    color: '#f8fafc',
    fontSize: 34,
    fontWeight: '800',
    marginBottom: 12,
    letterSpacing: 1,
  },
  scoreRow: {
    flexDirection: 'row',
    gap: 12,
  },
  scoreBox: {
    flex: 1,
    backgroundColor: '#1e293b',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  scoreLabel: {
    color: '#94a3b8',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  scoreVal: {
    color: '#f8fafc',
    fontSize: 24,
    fontWeight: '800',
    marginTop: 2,
  },
  board: {
    width: BOARD_SIZE,
    height: BOARD_HEIGHT,
    backgroundColor: '#020617',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#22c55e',
    position: 'relative',
    overflow: 'hidden',
  },
  segment: {
    position: 'absolute',
    width: CELL - 1,
    height: CELL - 1,
    backgroundColor: '#22c55e',
    borderRadius: 3,
  },
  head: {
    backgroundColor: '#4ade80',
    shadowColor: '#4ade80',
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  food: {
    position: 'absolute',
    width: CELL - 1,
    height: CELL - 1,
    backgroundColor: '#ef4444',
    borderRadius: CELL / 2,
    shadowColor: '#ef4444',
    shadowOpacity: 0.9,
    shadowRadius: 6,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(2,6,23,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  overText: {
    color: '#f8fafc',
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 8,
  },
  overSub: {
    color: '#94a3b8',
    fontSize: 18,
    marginBottom: 24,
  },
  btn: {
    backgroundColor: '#22c55e',
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 12,
  },
  btnText: {
    color: '#0f172a',
    fontWeight: '800',
    fontSize: 16,
  },
  hint: {
    color: '#64748b',
    fontSize: 13,
    marginTop: 16,
  },
  controls: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
    width: SCREEN_W - 32,
  },
  ctrlBtn: {
    flex: 1,
    backgroundColor: '#1e293b',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  ctrlText: {
    color: '#f8fafc',
    fontWeight: '700',
    fontSize: 15,
  },
});
