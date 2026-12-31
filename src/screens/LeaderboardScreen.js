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
import { getLeaderboard } from '../storage';
import { GAME_MODES } from './ModesScreen';
import { tap } from '../haptics';

function fmtDate(ts) {
  const d = new Date(ts);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  return `${dd}.${mm}.${d.getFullYear()}`;
}

const MEDALS = ['🥇', '🥈', '🥉'];

export default function LeaderboardScreen({ onBack }) {
  const [data, setData] = useState({});
  const [mode, setMode] = useState('classic');

  useEffect(() => {
    getLeaderboard().then(setData);
  }, []);

  const rows = data[mode] || [];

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
        <Text style={styles.title}>Leaderboard</Text>
        <View style={styles.spacer} />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsScroll}
        contentContainerStyle={styles.tabs}
      >
        {GAME_MODES.map((m) => {
          const active = mode === m.id;
          return (
            <TouchableOpacity
              key={m.id}
              style={[
                styles.tab,
                active && { backgroundColor: m.accent, borderColor: m.accent },
              ]}
              onPress={() => {
                tap();
                setMode(m.id);
              }}
            >
              <Text style={styles.tabIcon}>{m.icon}</Text>
              <Text
                style={[
                  styles.tabText,
                  active && { color: colors.bg, fontWeight: '900' },
                ]}
              >
                {m.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.list}>
        {rows.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🏆</Text>
            <Text style={styles.emptyText}>
              Bu rejimda hali natijalar yöq
            </Text>
            <Text style={styles.emptySub}>
              Öyinni boşlab birinçi natijani qöying!
            </Text>
          </View>
        ) : (
          rows.map((r, i) => (
            <View
              key={i}
              style={[
                styles.row,
                i < 3 && styles.rowTop,
              ]}
            >
              <View style={styles.rank}>
                <Text style={styles.rankText}>
                  {MEDALS[i] || `#${i + 1}`}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.score}>{r.score}</Text>
                <Text style={styles.meta}>
                  🍎 {r.apples || 0}  •  {fmtDate(r.date)}
                </Text>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  // Without flexGrow: 0 the horizontal tab strip grows to half the screen.
  tabsScroll: { flexGrow: 0 },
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
  tabs: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  tabIcon: { fontSize: 14 },
  tabText: {
    color: colors.text,
    fontWeight: '700',
  },
  list: {
    padding: spacing.lg,
    gap: spacing.sm,
    paddingBottom: spacing.xxl,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  rowTop: {
    borderColor: colors.gold + '77',
  },
  rank: {
    width: 40,
    alignItems: 'center',
  },
  rankText: {
    fontSize: 26,
    fontWeight: '900',
    color: colors.text,
  },
  score: {
    ...typography.h2,
    color: colors.text,
  },
  meta: {
    color: colors.textDim,
    fontSize: 12,
    marginTop: 2,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: spacing.xxl * 2,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  emptyText: {
    ...typography.h3,
    color: colors.text,
  },
  emptySub: {
    color: colors.textDim,
    ...typography.body,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
});
