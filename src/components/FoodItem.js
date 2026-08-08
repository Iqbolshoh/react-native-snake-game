import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { FOOD_TYPES } from '../game/foods';

// Ovqat rendering — pulsatsiya bilan, TTL bo'lsa progress halqasi bilan
export default function FoodItem({ food, cell, padding, now }) {
  const info = FOOD_TYPES[food.type];
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.15,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  // TTL bor bo'lsa — qolgan vaqtga qarab shaffoflik
  let ttlOpacity = 1;
  if (food.expiresAt > 0) {
    const left = food.expiresAt - now;
    const total = FOOD_TYPES[food.type].ttl;
    ttlOpacity = Math.max(0.3, Math.min(1, left / total));
  }

  return (
    <Animated.View
      style={[
        styles.wrap,
        {
          left: padding + food.x * cell,
          top: padding + food.y * cell,
          width: cell - 1,
          height: cell - 1,
          transform: [{ scale: pulse }],
          opacity: ttlOpacity,
        },
      ]}
    >
      <View
        style={[
          styles.core,
          {
            backgroundColor: info.color,
            shadowColor: info.color,
            shadowRadius: info.glow,
            borderRadius: cell / 2,
          },
        ]}
      />
      {food.type !== 'apple' && (
        <Text style={[styles.emoji, { fontSize: cell * 0.7 }]}>{info.emoji}</Text>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  core: {
    ...StyleSheet.absoluteFillObject,
    shadowOpacity: 0.9,
  },
  emoji: {
    position: 'absolute',
    textAlign: 'center',
  },
});
