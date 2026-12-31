import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

// A single particle
function Particle({ angle, distance, color, size, delay = 0, onDone }) {
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;
    Animated.parallel([
      Animated.timing(translateX, {
        toValue: dx,
        duration: 500,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: dy,
        duration: 500,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 500,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 0.3,
        duration: 500,
        delay,
        useNativeDriver: true,
      }),
    ]).start(onDone);
  }, []);

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          width: size,
          height: size,
          backgroundColor: color,
          opacity,
          transform: [{ translateX }, { translateY }, { scale }],
        },
      ]}
    />
  );
}

// x, y: centre coordinates (inside the board)
// color: particle colour
// count: how many particles to emit
export default function ParticleBurst({ x, y, color, count = 6, onDone }) {
  const doneRef = useRef(0);
  const handleDone = () => {
    doneRef.current += 1;
    if (doneRef.current >= count && onDone) onDone();
  };

  const particles = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.3;
    const distance = 24 + Math.random() * 12;
    const size = 4 + Math.random() * 3;
    particles.push(
      <Particle
        key={i}
        angle={angle}
        distance={distance}
        color={color}
        size={size}
        onDone={handleDone}
      />,
    );
  }

  return (
    <View
      pointerEvents="none"
      style={[styles.wrap, { left: x, top: y }]}
    >
      {particles}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    width: 0,
    height: 0,
    zIndex: 90,
  },
  particle: {
    position: 'absolute',
    borderRadius: 999,
  },
});
