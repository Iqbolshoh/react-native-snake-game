import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../theme';
import { POWERUP_TYPES } from '../game/powerups';

function EffectBadge({ type, remaining, total }) {
  const info = POWERUP_TYPES[type];
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  const progress = total > 0 ? (remaining / total) : 1;

  return (
    <Animated.View
      style={[
        styles.badge,
        { borderColor: info.color, transform: [{ scale: pulse }] },
      ]}
    >
      <Text style={styles.emoji}>{info.emoji}</Text>
      {total > 0 && (
        <View style={styles.barTrack}>
          <View
            style={[
              styles.barFill,
              { width: `${progress * 100}%`, backgroundColor: info.color },
            ]}
          />
        </View>
      )}
    </Animated.View>
  );
}

// active: {shield: bool, ghostUntil, speedUntil, slowUntil, magnetUntil}
export default function EffectsBar({ effects, now }) {
  const badges = [];

  if (effects.shield) {
    badges.push({ type: 'shield', remaining: 0, total: 0 });
  }
  const durMap = {
    speed: 5000,
    slow: 5000,
    ghost: 5000,
    magnet: 6000,
  };
  for (const key of ['speed', 'slow', 'ghost', 'magnet']) {
    const untilKey = key + 'Until';
    const until = effects[untilKey];
    if (until && until > now) {
      badges.push({
        type: key,
        remaining: until - now,
        total: durMap[key],
      });
    }
  }

  if (badges.length === 0) return null;

  return (
    <View style={styles.wrap}>
      {badges.map((b) => (
        <EffectBadge key={b.type} {...b} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
    justifyContent: 'center',
  },
  badge: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    borderWidth: 2,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 2,
  },
  emoji: {
    fontSize: 22,
  },
  barTrack: {
    position: 'absolute',
    bottom: 2,
    left: 2,
    right: 2,
    height: 3,
    backgroundColor: colors.bgDeep,
    borderRadius: 2,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 2,
  },
});
