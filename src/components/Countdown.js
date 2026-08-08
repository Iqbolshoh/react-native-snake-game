import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';
import { tap } from '../haptics';

export default function Countdown({ onDone }) {
  const [n, setN] = useState(3);
  const scale = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const seq = [3, 2, 1, 'GO'];
    let i = 0;

    const step = () => {
      const val = seq[i];
      setN(val);
      tap();
      scale.setValue(0.3);
      opacity.setValue(1);
      Animated.parallel([
        Animated.spring(scale, {
          toValue: 1.2,
          friction: 4,
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.delay(400),
          Animated.timing(opacity, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
        ]),
      ]).start(() => {
        i += 1;
        if (i < seq.length) step();
        else onDone();
      });
    };

    step();
  }, []);

  return (
    <View pointerEvents="none" style={styles.overlay}>
      <Animated.Text
        style={[
          styles.text,
          n === 'GO' && styles.textGo,
          { opacity, transform: [{ scale }] },
        ]}
      >
        {n}
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(2,6,23,0.5)',
    zIndex: 200,
  },
  text: {
    fontSize: 140,
    fontWeight: '900',
    color: colors.text,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 0, height: 6 },
    textShadowRadius: 20,
  },
  textGo: {
    fontSize: 100,
    color: colors.primary,
  },
});
