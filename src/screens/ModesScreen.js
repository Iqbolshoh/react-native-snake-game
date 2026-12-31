import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, spacing, typography } from '../theme';
import { tap } from '../haptics';

export const GAME_MODES = [
  {
    id: 'classic',
    name: 'Classic',
    icon: '🐍',
    desc: "Klassik ilon — devor va öziga urilma",
    accent: colors.primary,
  },
  {
    id: 'endless',
    name: 'Endless',
    icon: '♾️',
    desc: 'Devor yöq — çetdan çiqib qaytadan kiradi',
    accent: colors.purple,
  },
  {
    id: 'timeattack',
    name: 'Time Attack',
    icon: '⏱',
    desc: '60 sekundda eng köp olma yeng',
    accent: colors.warning,
  },
  {
    id: 'obstacles',
    name: 'Obstacles',
    icon: '🧱',
    desc: 'Maydonda toşlar bor — ehtiyot böling',
    accent: colors.danger,
  },
  {
    id: 'zen',
    name: 'Zen',
    icon: '🧘',
    desc: "Ölim yöq — dam oliş uçun",
    accent: '#06b6d4',
  },
];

export default function ModesScreen({ onBack, onSelect }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            tap();
            onBack();
          }}
          style={styles.backBtn}
        >
          <Text style={styles.backText}>← Orqaga</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Rejim tanlang</Text>
        <View style={styles.spacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      >
        {GAME_MODES.map((m) => (
          <TouchableOpacity
            key={m.id}
            activeOpacity={0.85}
            onPress={() => {
              tap();
              onSelect(m.id);
            }}
            style={[styles.card, { borderLeftColor: m.accent }]}
          >
            <View style={[styles.iconBox, { backgroundColor: m.accent + '22' }]}>
              <Text style={styles.icon}>{m.icon}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.name, { color: m.accent }]}>{m.name}</Text>
              <Text style={styles.desc}>{m.desc}</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    justifyContent: 'space-between',
  },
  backBtn: {
    padding: spacing.sm,
  },
  backText: {
    color: colors.primary,
    ...typography.h3,
  },
  title: {
    ...typography.h2,
    color: colors.text,
  },
  spacer: { width: 80 },
  list: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderLeftWidth: 4,
    padding: spacing.lg,
    borderRadius: radius.lg,
    gap: spacing.lg,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 28,
  },
  name: {
    ...typography.h3,
    marginBottom: 2,
  },
  desc: {
    color: colors.textDim,
    fontSize: 13,
  },
  chevron: {
    color: colors.textMute,
    fontSize: 28,
    fontWeight: '300',
  },
});
