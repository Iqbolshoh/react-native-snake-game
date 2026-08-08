import React, { useEffect, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, spacing, typography } from '../theme';
import {
  getSettings,
  saveSettings,
  resetAll,
} from '../storage';
import { setHapticsEnabled, tap } from '../haptics';
import { setSoundEnabled } from '../sound';

const DIFFICULTIES = [
  { id: 'easy', label: 'Oson', color: '#22c55e' },
  { id: 'normal', label: 'Oddiy', color: '#f59e0b' },
  { id: 'hard', label: 'Qiyin', color: '#ef4444' },
];

function Row({ title, subtitle, children }) {
  return (
    <View style={styles.row}>
      <View style={{ flex: 1 }}>
        <Text style={styles.rowTitle}>{title}</Text>
        {subtitle && <Text style={styles.rowSub}>{subtitle}</Text>}
      </View>
      {children}
    </View>
  );
}

export default function SettingsScreen({ onBack }) {
  const [settings, setSettings] = useState({
    sound: true,
    haptics: true,
    difficulty: 'normal',
  });

  useEffect(() => {
    getSettings().then(setSettings);
  }, []);

  const update = (patch) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    saveSettings(next);
    if ('haptics' in patch) setHapticsEnabled(patch.haptics);
    if ('sound' in patch) setSoundEnabled(patch.sound);
  };

  const handleReset = () => {
    Alert.alert(
      'Hammasini o\'chirishmi?',
      'Best score, statistika va sozlamalar tozalanadi. Bekor qilib bo\'lmaydi.',
      [
        { text: 'Yo\'q', style: 'cancel' },
        {
          text: 'Ha, o\'chir',
          style: 'destructive',
          onPress: async () => {
            await resetAll();
            setSettings({ sound: true, haptics: true, difficulty: 'normal' });
            Alert.alert('Tayyor', 'Hammasi tozalandi.');
          },
        },
      ],
    );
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
        <Text style={styles.title}>Sozlamalar</Text>
        <View style={styles.spacer} />
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.section}>Umumiy</Text>

        <View style={styles.card}>
          <Row title="🔊 Ovoz" subtitle="O'yin tovushlari">
            <Switch
              value={settings.sound}
              onValueChange={(v) => update({ sound: v })}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#fff"
            />
          </Row>
          <View style={styles.sep} />
          <Row title="📳 Vibratsiya" subtitle="Haptic feedback">
            <Switch
              value={settings.haptics}
              onValueChange={(v) => update({ haptics: v })}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#fff"
            />
          </Row>
        </View>

        <Text style={styles.section}>Qiyinlik</Text>
        <View style={styles.card}>
          <View style={styles.diffRow}>
            {DIFFICULTIES.map((d) => {
              const active = settings.difficulty === d.id;
              return (
                <TouchableOpacity
                  key={d.id}
                  onPress={() => {
                    tap();
                    update({ difficulty: d.id });
                  }}
                  style={[
                    styles.diffBtn,
                    active && { backgroundColor: d.color, borderColor: d.color },
                  ]}
                >
                  <Text
                    style={[
                      styles.diffText,
                      active && { color: colors.bg, fontWeight: '900' },
                    ]}
                  >
                    {d.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <Text style={styles.hint}>
            Ilon qanchalik tez harakatlanishi. Rekord uchun {' '}
            <Text style={{ color: colors.warning }}>Oddiy</Text> tavsiya etiladi.
          </Text>
        </View>

        <Text style={styles.section}>Xavfli</Text>
        <View style={styles.card}>
          <TouchableOpacity onPress={handleReset} style={styles.dangerBtn}>
            <Text style={styles.dangerText}>🗑 Barcha ma'lumotlarni o'chirish</Text>
          </TouchableOpacity>
        </View>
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
  backBtn: { padding: spacing.sm },
  backText: { color: colors.primary, ...typography.h3 },
  title: { ...typography.h2, color: colors.text },
  spacer: { width: 80 },
  body: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.xxl,
  },
  section: {
    ...typography.caption,
    color: colors.textDim,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
    paddingHorizontal: spacing.xs,
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  rowTitle: {
    ...typography.h3,
    color: colors.text,
  },
  rowSub: {
    color: colors.textDim,
    fontSize: 12,
    marginTop: 2,
  },
  sep: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.xs,
  },
  diffRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  diffBtn: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bgDeep,
    alignItems: 'center',
  },
  diffText: {
    color: colors.text,
    ...typography.body,
  },
  hint: {
    color: colors.textMute,
    fontSize: 12,
    padding: spacing.sm,
    lineHeight: 18,
  },
  dangerBtn: {
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.danger,
    alignItems: 'center',
  },
  dangerText: {
    color: colors.danger,
    ...typography.h3,
  },
});
