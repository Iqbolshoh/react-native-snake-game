import React, { useEffect, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, spacing, typography } from '../theme';
import { SKINS } from '../game/skins';
import {
  getOwnedSkins,
  ownSkin,
  getActiveSkin,
  setActiveSkin,
  getCoins,
  spendCoins,
} from '../storage';
import { tap } from '../haptics';

export default function ShopScreen({ onBack }) {
  const [owned, setOwned] = useState(new Set(['classic']));
  const [active, setActive] = useState('classic');
  const [coins, setCoins] = useState(0);

  const refresh = async () => {
    setOwned(new Set(await getOwnedSkins()));
    setActive(await getActiveSkin());
    setCoins(await getCoins());
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleBuy = async (skin) => {
    tap();
    const { ok, coins: newCoins } = await spendCoins(skin.price);
    if (!ok) {
      Alert.alert(
        'Yetarli tanga yo\'q',
        `Kerak: ${skin.price} 💰\nSizda: ${coins} 💰\n\nBir necha o'yin o'ynab tanga to'plang!`,
      );
      return;
    }
    await ownSkin(skin.id);
    await setActiveSkin(skin.id);
    setCoins(newCoins);
    await refresh();
    Alert.alert('Xarid muvaffaqiyatli!', `"${skin.name}" sotib olindi va tanlandi. 🎉`);
  };

  const handleSelect = async (skin) => {
    tap();
    await setActiveSkin(skin.id);
    await refresh();
  };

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
        <Text style={styles.title}>Do'kon</Text>
        <View style={styles.coinsPill}>
          <Text style={styles.coinsText}>💰 {coins}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.section}>Ilon skinlari</Text>

        {Object.values(SKINS).map((skin) => {
          const isOwned = owned.has(skin.id);
          const isActive = active === skin.id;
          return (
            <View key={skin.id} style={styles.card}>
              <View
                style={[styles.preview, { backgroundColor: skin.body }]}
              >
                <View
                  style={[styles.previewHead, { backgroundColor: skin.head }]}
                />
                <Text style={styles.previewIcon}>{skin.icon}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{skin.name}</Text>
                <Text style={styles.priceText}>
                  {skin.price === 0
                    ? 'Bepul'
                    : `💰 ${skin.price}`}
                </Text>
              </View>
              {isActive ? (
                <View style={styles.activeBadge}>
                  <Text style={styles.activeBadgeText}>✓ Faol</Text>
                </View>
              ) : isOwned ? (
                <TouchableOpacity
                  onPress={() => handleSelect(skin)}
                  style={styles.btnSelect}
                >
                  <Text style={styles.btnSelectText}>Tanlash</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  onPress={() => handleBuy(skin)}
                  style={styles.btnBuy}
                >
                  <Text style={styles.btnBuyText}>Sotib olish</Text>
                </TouchableOpacity>
              )}
            </View>
          );
        })}

        <Text style={styles.hint}>
          O'yin o'ynab tanga to'plang. Har 10 ochkoga 1 tanga + yutuqlardan bonus.
        </Text>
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
    gap: spacing.sm,
  },
  backBtn: { padding: spacing.sm },
  backText: { color: colors.primary, ...typography.h3 },
  title: { ...typography.h2, color: colors.text, flex: 1, textAlign: 'center' },
  coinsPill: {
    backgroundColor: colors.surface,
    borderColor: colors.gold,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  coinsText: {
    color: colors.gold,
    fontWeight: '800',
    fontSize: 14,
  },
  body: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.xxl,
  },
  section: {
    ...typography.caption,
    color: colors.textDim,
    marginBottom: spacing.xs,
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
  preview: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  previewHead: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 4,
    top: 6,
    right: 6,
  },
  previewIcon: {
    fontSize: 28,
  },
  name: {
    ...typography.h3,
    color: colors.text,
  },
  priceText: {
    color: colors.gold,
    fontWeight: '700',
    marginTop: 2,
  },
  activeBadge: {
    backgroundColor: colors.primary + '22',
    borderColor: colors.primary,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  activeBadgeText: {
    color: colors.primary,
    fontWeight: '900',
    fontSize: 13,
  },
  btnBuy: {
    backgroundColor: colors.gold,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
  },
  btnBuyText: {
    color: colors.bg,
    fontWeight: '900',
    fontSize: 13,
  },
  btnSelect: {
    backgroundColor: colors.bgDeep,
    borderColor: colors.border,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
  },
  btnSelectText: {
    color: colors.text,
    fontWeight: '700',
    fontSize: 13,
  },
  hint: {
    color: colors.textMute,
    fontSize: 12,
    textAlign: 'center',
    marginTop: spacing.md,
    lineHeight: 18,
  },
});
