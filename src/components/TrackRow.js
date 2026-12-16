import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Artwork from './Artwork';
import { colors } from '../theme';

export default function TrackRow({ track, onPress, onMore, showArtistImage = false, trailing = 'ellipsis-horizontal' }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <Artwork item={track} size={54} rounded={showArtistImage} />
      <View style={styles.copy}>
        <Text numberOfLines={1} style={styles.title}>{track.title || track.name}</Text>
        <Text numberOfLines={1} style={styles.subtitle}>{track.artist || track.detail || 'Artist'}</Text>
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel="More options" hitSlop={10} onPress={onMore || onPress} style={styles.more}>
        <Ionicons name={trailing} size={20} color={colors.muted} />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 70, paddingVertical: 7, gap: 13 },
  pressed: { opacity: 0.7 },
  copy: { flex: 1, minWidth: 0 },
  title: { color: colors.text, fontSize: 14, fontWeight: '700', marginBottom: 4 },
  subtitle: { color: colors.muted, fontSize: 12 },
  more: { width: 34, height: 42, alignItems: 'center', justifyContent: 'center' },
});
