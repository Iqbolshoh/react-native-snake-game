import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';
import { tap } from '../haptics';

const STEPS = [
  {
    icon: '👆',
    title: 'Swipe qiling',
    desc: 'Ekranda barmog\'ingizni tortib ilonni boshqaring: yuqori, past, chap, o\'ng',
  },
  {
    icon: '🍎',
    title: 'Olmalarni yeng',
    desc: 'Har olma +1 ochko va ilon uzayadi. Rekordga intiling!',
  },
  {
    icon: '⚡',
    title: 'Ehtiyot bo\'ling',
    desc: 'Devor yoki o\'z tanangizga urilmang! O\'yin tugab qoladi.',
  },
];

export default function TutorialOverlay({ onDone }) {
  const [step, setStep] = useState(0);
  const isLast = step === STEPS.length - 1;
  const s = STEPS[step];

  const next = () => {
    tap();
    if (isLast) onDone();
    else setStep(step + 1);
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.panel}>
        <Text style={styles.icon}>{s.icon}</Text>
        <Text style={styles.title}>{s.title}</Text>
        <Text style={styles.desc}>{s.desc}</Text>

        <View style={styles.dots}>
          {STEPS.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === step && styles.dotActive]}
            />
          ))}
        </View>

        <TouchableOpacity style={styles.btn} onPress={next}>
          <Text style={styles.btnText}>
            {isLast ? "Boshlaymiz! 🚀" : 'Keyingi →'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onDone} style={styles.skip}>
          <Text style={styles.skipText}>O'tkazib yuborish</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(2,6,23,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    zIndex: 400,
  },
  panel: {
    backgroundColor: colors.surface,
    borderColor: colors.primary,
    borderWidth: 2,
    borderRadius: radius.xl,
    padding: spacing.xl,
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
  },
  icon: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  title: {
    ...typography.title,
    color: colors.text,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  desc: {
    color: colors.textDim,
    ...typography.body,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  dots: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
  },
  dotActive: {
    width: 24,
    backgroundColor: colors.primary,
  },
  btn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    width: '100%',
    alignItems: 'center',
  },
  btnText: {
    ...typography.h3,
    color: colors.bg,
    fontWeight: '900',
  },
  skip: {
    marginTop: spacing.md,
    padding: spacing.sm,
  },
  skipText: {
    color: colors.textMute,
    ...typography.body,
  },
});
