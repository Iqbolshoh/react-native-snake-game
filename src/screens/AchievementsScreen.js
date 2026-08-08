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
import { ACHIEVEMENTS } from '../game/achievements';
import { getUnlockedAchievements, getCoins } from '../storage';
import { tap } from '../haptics';

export default function AchievementsScreen({ onBack }) {
  const [unlocked, setUnlocked] = useState(new Set());
  const [coins, setCoins] = useState(0);

  useEffect(() => {
    (async () => {
      setUnlocked(new Set(await getUnlockedAchievements()));
      setCoins(await getCoins());
    })();
  }, []);

  const unlockedCount = unlocked.size;
  const totalCount = ACHIEVEMENTS.length;
  const progress = totalCount > 0 ? unlockedCount / totalCount : 0;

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
        <Text style={styles.title}>Yutuqlar</Text>
        <View style={styles.spacer} />
      </View>

      <View style={styles.summary}>
        <View style={styles.summaryTop}>
          <Text style={styles.summaryLabel}>OCHILGAN</Text>
          <Text style={styles.summaryCoins}>💰 {coins}</Text>
        </View>
        <Text style={styles.summaryValue}>
          {unlockedCount} / {totalCount}
        </Text>
        <View style={styles.progressTrack}>
          <View
            style={[styles.progressFill, { width: `${progress * 100}%` }]}
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {ACHIEVEMENTS.map((a) => {
          const isUnlocked = unlocked.has(a.id);
          return (
            <View
              key={a.id}
              style={[
                styles.card,
                isUnlocked && styles.cardUnlocked,
              ]}
            >
              <Text
                style={[
                  styles.icon,
                  !isUnlocked && { opacity: 0.3 },
                ]}
              >
                {isUnlocked ? a.icon : '🔒'}
              </Text>
              <View style={{ flex: 1 }}>
                <Text
                  style={[
                    styles.name,
                    !isUnlocked && { color: colors.textMute },
                  ]}
                >
                  {a.name}
                </Text>
                <Text style={styles.desc}>{a.desc}</Text>
              </View>
              <View style={styles.reward}>
                <Text
                  style={[
                    styles.rewardText,
                    !isUnlocked && { color: colors.textMute },
                  ]}
                >
                  +{a.coins}
                </Text>
                <Text style={styles.rewardIcon}>💰</Text>
              </View>
            </View>
          );
        })}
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
  summary: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    borderColor: colors.gold,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  summaryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    ...typography.caption,
    color: colors.textDim,
  },
  summaryCoins: {
    ...typography.h3,
    color: colors.gold,
  },
  summaryValue: {
    ...typography.title,
    color: colors.text,
    marginVertical: spacing.sm,
  },
  progressTrack: {
    height: 6,
    backgroundColor: colors.bgDeep,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.gold,
  },
  list: {
    padding: spacing.lg,
    gap: spacing.sm,
    paddingBottom: spacing.xxl,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  cardUnlocked: {
    borderColor: colors.primary + '77',
  },
  icon: {
    fontSize: 36,
    width: 48,
    textAlign: 'center',
  },
  name: {
    ...typography.h3,
    color: colors.text,
  },
  desc: {
    color: colors.textDim,
    fontSize: 13,
    marginTop: 2,
  },
  reward: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.bgDeep,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  rewardText: {
    color: colors.gold,
    fontWeight: '800',
    fontSize: 13,
  },
  rewardIcon: {
    fontSize: 12,
  },
});
