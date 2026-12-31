import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text } from 'react-native';
import { colors, radius } from '../theme';

// The colour changes with the combo level
const COLOR_TIERS = [
  { min: 2, color: '#facc15', label: 'x2 COMBO' },
  { min: 3, color: '#fb923c', label: 'x3 COMBO!' },
  { min: 5, color: '#ef4444', label: 'x5 MEGA!' },
  { min: 8, color: '#a855f7', label: 'x8 INSANE!' },
];

function tierFor(mult) {
  let t = COLOR_TIERS[0];
  for (const tt of COLOR_TIERS) if (mult >= tt.min) t = tt;
  return t;
}

export default function ComboBadge({ multiplier }) {
  const scale = useRef(new Animated.Value(0.6)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (multiplier < 2) {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
      return;
    }
    scale.setValue(0.6);
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  }, [multiplier]);

  if (multiplier < 2) return null;
  const t = tierFor(multiplier);

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.wrap,
        { borderColor: t.color, opacity, transform: [{ scale }] },
      ]}
    >
      <Text style={[styles.text, { color: t.color }]}>{t.label}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    top: 12,
    alignSelf: 'center',
    backgroundColor: 'rgba(2,6,23,0.9)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: radius.pill,
    borderWidth: 2,
    zIndex: 50,
  },
  text: {
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
});
