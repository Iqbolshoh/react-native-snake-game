import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, radius, spacing, typography } from '../theme';
import { tap } from '../haptics';

export default function GameOverModal({
  score,
  best,
  isRecord,
  apples,
  onRestart,
  onMenu,
}) {
  const scale = useRef(new Animated.Value(0.7)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const shimmer = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();

    if (isRecord) {
      Animated.loop(
        Animated.timing(shimmer, {
          toValue: 1,
          duration: 1600,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
      ).start();
    }
  }, []);

  const handleShare = async () => {
    tap();
    try {
      await Share.share({
        message: `🐍 Snake Pro'da ${score} ochko oldim! Meni yengishga urinib ko'r! 🎮`,
      });
    } catch {}
  };

  const shimmerX = shimmer.interpolate({
    inputRange: [0, 1],
    outputRange: [-200, 200],
  });

  return (
    <Animated.View style={[styles.overlay, { opacity }]}>
      <Animated.View style={[styles.panel, { transform: [{ scale }] }]}>
        {isRecord && (
          <View style={styles.recordBanner}>
            <Animated.View
              style={[
                styles.shimmer,
                { transform: [{ translateX: shimmerX }] },
              ]}
            />
            <Text style={styles.recordText}>🎉 YANGI REKORD! 🎉</Text>
          </View>
        )}

        <Text style={styles.icon}>{isRecord ? '👑' : '💀'}</Text>
        <Text style={styles.title}>
          {isRecord ? 'Ajoyib!' : 'Game Over'}
        </Text>

        <View style={styles.scores}>
          <View style={styles.scoreBox}>
            <Text style={styles.scoreLabel}>SCORE</Text>
            <Text style={styles.scoreValue}>{score}</Text>
          </View>
          <View style={styles.scoreBox}>
            <Text style={styles.scoreLabel}>BEST</Text>
            <Text style={[styles.scoreValue, { color: colors.gold }]}>
              {best}
            </Text>
          </View>
          <View style={styles.scoreBox}>
            <Text style={styles.scoreLabel}>🍎</Text>
            <Text style={styles.scoreValue}>{apples}</Text>
          </View>
        </View>

        <View style={styles.buttons}>
          <TouchableOpacity
            style={[styles.btn, styles.btnPrimary]}
            onPress={() => {
              tap();
              onRestart();
            }}
          >
            <Text style={styles.btnPrimaryText}>🔄 Qayta boshlash</Text>
          </TouchableOpacity>

          <View style={{ flexDirection: 'row', gap: spacing.sm }}>
            <TouchableOpacity
              style={[styles.btn, styles.btnSecondary, { flex: 1 }]}
              onPress={handleShare}
            >
              <Text style={styles.btnSecondaryText}>📤 Ulashish</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btn, styles.btnSecondary, { flex: 1 }]}
              onPress={() => {
                tap();
                onMenu();
              }}
            >
              <Text style={styles.btnSecondaryText}>🏠 Menyu</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(2,6,23,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    zIndex: 300,
  },
  panel: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.xl,
    padding: spacing.xl,
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
  },
  recordBanner: {
    backgroundColor: colors.gold + '22',
    borderColor: colors.gold,
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    marginBottom: spacing.md,
    overflow: 'hidden',
    position: 'relative',
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 80,
    backgroundColor: 'rgba(255,255,255,0.3)',
    transform: [{ skewX: '-20deg' }],
  },
  recordText: {
    color: colors.gold,
    ...typography.h3,
    letterSpacing: 1,
  },
  icon: {
    fontSize: 64,
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.title,
    color: colors.text,
    marginBottom: spacing.lg,
  },
  scores: {
    flexDirection: 'row',
    gap: spacing.sm,
    width: '100%',
    marginBottom: spacing.xl,
  },
  scoreBox: {
    flex: 1,
    backgroundColor: colors.bgDeep,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: 'center',
  },
  scoreLabel: {
    ...typography.caption,
    color: colors.textDim,
  },
  scoreValue: {
    ...typography.h2,
    color: colors.text,
    marginTop: 2,
  },
  buttons: {
    width: '100%',
    gap: spacing.sm,
  },
  btn: {
    padding: spacing.md,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  btnPrimary: {
    backgroundColor: colors.primary,
  },
  btnPrimaryText: {
    ...typography.h3,
    color: colors.bg,
    fontWeight: '900',
  },
  btnSecondary: {
    backgroundColor: colors.bgDeep,
    borderColor: colors.border,
    borderWidth: 1,
  },
  btnSecondaryText: {
    color: colors.text,
    ...typography.body,
  },
});
