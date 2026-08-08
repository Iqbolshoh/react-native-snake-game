import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, spacing, typography } from '../theme';
import { tap } from '../haptics';

function MenuButton({ label, icon, onPress, variant = 'default' }) {
  const isPrimary = variant === 'primary';
  return (
    <TouchableOpacity
      onPress={() => {
        tap();
        onPress();
      }}
      activeOpacity={0.8}
      style={[styles.btn, isPrimary && styles.btnPrimary]}
    >
      <Text style={styles.btnIcon}>{icon}</Text>
      <Text style={[styles.btnLabel, isPrimary && styles.btnLabelPrimary]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export default function MenuScreen({ onNavigate, best = 0 }) {
  const float = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: 1,
          duration: 2000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 2000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  const translateY = float.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -10],
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.top}>
        <Animated.Text style={[styles.logo, { transform: [{ translateY }] }]}>
          🐍
        </Animated.Text>
        <Text style={styles.title}>SNAKE</Text>
        <Text style={styles.subtitle}>Pro Edition</Text>
        {best > 0 && (
          <View style={styles.bestPill}>
            <Text style={styles.bestPillText}>🏆 Rekord: {best}</Text>
          </View>
        )}
      </View>

      <View style={styles.buttons}>
        <MenuButton
          label="O'YNASH"
          icon="▶️"
          variant="primary"
          onPress={() => onNavigate('modes')}
        />
        <MenuButton
          label="Sozlamalar"
          icon="⚙️"
          onPress={() => onNavigate('settings')}
        />
        <MenuButton
          label="Statistika"
          icon="📊"
          onPress={() => onNavigate('stats')}
        />
        <MenuButton
          label="Yutuqlar"
          icon="🏆"
          onPress={() => onNavigate('achievements')}
        />
        <MenuButton
          label="Leaderboard"
          icon="🏅"
          onPress={() => onNavigate('leaderboard')}
        />
        <MenuButton
          label="Do'kon"
          icon="🛒"
          onPress={() => onNavigate('shop')}
        />
        <MenuButton
          label="Haqida"
          icon="ℹ️"
          onPress={() => onNavigate('about')}
        />
      </View>

      <Text style={styles.footer}>Iqbolshoh tomonidan yaratildi 💚</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: spacing.xl,
    justifyContent: 'space-between',
  },
  top: {
    alignItems: 'center',
    marginTop: spacing.xxl,
  },
  logo: {
    fontSize: 80,
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.hero,
    color: colors.text,
    letterSpacing: 6,
  },
  subtitle: {
    ...typography.body,
    color: colors.primary,
    letterSpacing: 4,
    marginTop: spacing.xs,
  },
  bestPill: {
    marginTop: spacing.lg,
    backgroundColor: colors.surface,
    borderColor: colors.gold,
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  bestPillText: {
    color: colors.gold,
    ...typography.h3,
  },
  buttons: {
    gap: spacing.md,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    padding: spacing.lg,
    borderRadius: radius.lg,
    gap: spacing.md,
  },
  btnPrimary: {
    backgroundColor: colors.primary,
    borderColor: colors.primaryLight,
    shadowColor: colors.primary,
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  btnIcon: {
    fontSize: 22,
  },
  btnLabel: {
    ...typography.h3,
    color: colors.text,
    flex: 1,
  },
  btnLabelPrimary: {
    color: colors.bg,
    fontWeight: '900',
    letterSpacing: 2,
  },
  footer: {
    textAlign: 'center',
    color: colors.textMute,
    ...typography.body,
    marginBottom: spacing.md,
  },
});
