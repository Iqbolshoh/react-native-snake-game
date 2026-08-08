import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';
import { tap } from '../haptics';

function Item({ icon, label, onPress, danger }) {
  return (
    <TouchableOpacity
      style={[styles.btn, danger && styles.btnDanger]}
      onPress={() => {
        tap();
        onPress();
      }}
      activeOpacity={0.8}
    >
      <Text style={styles.icon}>{icon}</Text>
      <Text style={[styles.label, danger && styles.labelDanger]}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function PauseMenu({ onResume, onRestart, onMenu }) {
  return (
    <View style={styles.overlay}>
      <View style={styles.panel}>
        <Text style={styles.title}>⏸ Pauza</Text>
        <View style={{ gap: spacing.sm, marginTop: spacing.lg }}>
          <Item icon="▶️" label="Davom etish" onPress={onResume} />
          <Item icon="🔄" label="Qayta boshlash" onPress={onRestart} />
          <Item icon="🏠" label="Bosh menyuga" onPress={onMenu} danger />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(2,6,23,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 200,
    padding: spacing.xl,
  },
  panel: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.xl,
    padding: spacing.xl,
    width: '100%',
    maxWidth: 320,
  },
  title: {
    ...typography.title,
    color: colors.text,
    textAlign: 'center',
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.bgDeep,
    borderColor: colors.border,
    borderWidth: 1,
    padding: spacing.lg,
    borderRadius: radius.md,
  },
  btnDanger: {
    borderColor: colors.danger + '55',
  },
  icon: { fontSize: 22 },
  label: {
    ...typography.h3,
    color: colors.text,
    flex: 1,
  },
  labelDanger: {
    color: colors.danger,
  },
});
