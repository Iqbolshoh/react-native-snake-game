import React from 'react';
import {
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, spacing, typography } from '../theme';
import { tap } from '../haptics';

export default function AboutScreen({ onBack }) {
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
        <Text style={styles.title}>Haqida</Text>
        <View style={styles.spacer} />
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.logo}>
          <Text style={{ fontSize: 80 }}>🐍</Text>
          <Text style={styles.appName}>Snake Pro</Text>
          <Text style={styles.version}>v1.0.0</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.p}>
            Bu o'yin React Native va Expo yordamida yaratildi. Ochiq kod, {' '}
            har kim rivojlantirishga qo'shim qo'shishi mumkin.
          </Text>
        </View>

        <Text style={styles.section}>Muallif</Text>
        <View style={styles.card}>
          <Text style={styles.author}>Iqbolshoh Ilhomjonov</Text>
          <Text style={styles.email}>iilhomjonov777@gmail.com</Text>
        </View>

        <Text style={styles.section}>Havolalar</Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.link}
            onPress={() => {
              tap();
              Linking.openURL(
                'https://github.com/Iqbolshoh/react-native-snake-game',
              );
            }}
          >
            <Text style={styles.linkIcon}>📦</Text>
            <Text style={styles.linkText}>GitHub — kodni ko'rish</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.section}>Texnologiyalar</Text>
        <View style={styles.card}>
          <Text style={styles.tech}>⚛️  React Native 0.81</Text>
          <Text style={styles.tech}>🚀  Expo SDK 54</Text>
          <Text style={styles.tech}>👆  react-native-gesture-handler</Text>
          <Text style={styles.tech}>💾  AsyncStorage</Text>
          <Text style={styles.tech}>📳  expo-haptics</Text>
        </View>

        <Text style={styles.footer}>Made with 💚 in Uzbekistan</Text>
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
    gap: spacing.md,
    paddingBottom: spacing.xxl,
  },
  logo: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  appName: {
    ...typography.title,
    color: colors.text,
    marginTop: spacing.sm,
  },
  version: {
    color: colors.textDim,
    ...typography.body,
    marginTop: 2,
  },
  section: {
    ...typography.caption,
    color: colors.textDim,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  p: {
    color: colors.text,
    ...typography.body,
    lineHeight: 22,
  },
  author: {
    ...typography.h3,
    color: colors.text,
  },
  email: {
    color: colors.primary,
    ...typography.body,
    marginTop: 4,
  },
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.sm,
  },
  linkIcon: {
    fontSize: 22,
  },
  linkText: {
    color: colors.primary,
    ...typography.h3,
  },
  tech: {
    color: colors.text,
    ...typography.body,
    lineHeight: 24,
  },
  footer: {
    textAlign: 'center',
    color: colors.textMute,
    ...typography.body,
    marginTop: spacing.xl,
  },
});
