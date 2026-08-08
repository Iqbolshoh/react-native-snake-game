import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, spacing, typography } from '../theme';
import { getStats, getBest } from '../storage';
import { tap } from '../haptics';

function fmtTime(ms) {
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return `${h}s ${m}d`;
  if (m > 0) return `${m}d ${sec}s`;
  return `${sec}s`;
}

function StatCard({ icon, value, label, color }) {
  return (
    <View style={[styles.card, { borderTopColor: color || colors.primary }]}>
      <Text style={styles.cardIcon}>{icon}</Text>
      <Text style={[styles.cardValue, color && { color }]}>{value}</Text>
      <Text style={styles.cardLabel}>{label}</Text>
    </View>
  );
}

export default function StatsScreen({ onBack }) {
  const [stats, setStats] = useState({
    gamesPlayed: 0,
    totalApples: 0,
    totalDeaths: 0,
    totalPlayTimeMs: 0,
  });
  const [best, setBest] = useState(0);

  useEffect(() => {
    (async () => {
      setStats(await getStats());
      setBest(await getBest());
    })();
  }, []);

  const avgScore =
    stats.gamesPlayed > 0
      ? Math.round(stats.totalApples / stats.gamesPlayed)
      : 0;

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
        <Text style={styles.title}>Statistika</Text>
        <View style={styles.spacer} />
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.hero}>
          <Text style={styles.heroLabel}>REKORD SCORE</Text>
          <Text style={styles.heroValue}>{best}</Text>
          <Text style={styles.heroSub}>🏆 shaxsiy eng yaxshi natija</Text>
        </View>

        <View style={styles.grid}>
          <StatCard
            icon="🎮"
            value={stats.gamesPlayed}
            label="O'yin"
            color={colors.primary}
          />
          <StatCard
            icon="🍎"
            value={stats.totalApples}
            label="Olma yeyildi"
            color={colors.danger}
          />
          <StatCard
            icon="💀"
            value={stats.totalDeaths}
            label="O'lim soni"
            color={colors.warning}
          />
          <StatCard
            icon="⏱"
            value={fmtTime(stats.totalPlayTimeMs)}
            label="Jami vaqt"
            color={colors.purple}
          />
          <StatCard
            icon="📈"
            value={avgScore}
            label="O'rtacha score"
            color="#06b6d4"
          />
          <StatCard
            icon="🏅"
            value={best}
            label="Eng yaxshi"
            color={colors.gold}
          />
        </View>

        {stats.gamesPlayed === 0 && (
          <Text style={styles.empty}>
            Hali o'yin o'ynamagansiz. Boshlang! 🎮
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    justifyContent: 'space-between',
  },
  backBtn: { padding: spacing.sm },
  backText: { color: colors.primary, ...typography.h3 },
  title: { ...typography.h2, color: colors.text },
  spacer: { width: 80 },
  body: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  hero: {
    backgroundColor: colors.surface,
    borderColor: colors.gold,
    borderWidth: 1,
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    shadowColor: colors.gold,
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 6,
  },
  heroLabel: {
    ...typography.caption,
    color: colors.textDim,
  },
  heroValue: {
    fontSize: 72,
    fontWeight: '900',
    color: colors.gold,
    marginVertical: spacing.xs,
  },
  heroSub: {
    color: colors.textDim,
    ...typography.body,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  card: {
    flexGrow: 1,
    flexBasis: '45%',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderTopWidth: 3,
    borderRadius: radius.lg,
    padding: spacing.lg,
    alignItems: 'center',
  },
  cardIcon: {
    fontSize: 32,
    marginBottom: spacing.xs,
  },
  cardValue: {
    ...typography.h2,
    color: colors.text,
  },
  cardLabel: {
    ...typography.caption,
    color: colors.textDim,
    marginTop: 2,
    textAlign: 'center',
  },
  empty: {
    textAlign: 'center',
    color: colors.textMute,
    ...typography.body,
    marginTop: spacing.xl,
  },
});
