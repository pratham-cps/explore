import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

export default function Chip({ label, active, onPress }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={[styles.chip, active && styles.active]}>
      <Text style={[styles.label, active && styles.activeLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: { paddingHorizontal: 15, paddingVertical: 9, borderRadius: 22, borderWidth: 1, borderColor: colors.line, backgroundColor: '#101812' },
  active: { borderColor: colors.green, backgroundColor: colors.green },
  label: { color: colors.text, fontSize: 12, fontWeight: '700' },
  activeLabel: { color: '#07130A' },
});
