import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Artwork({ item, size = 64, rounded = false, style }) {
  const palette = item?.palette || ['#214A3A', '#8BC99C', '#E4F0D7'];
  const radius = rounded ? size / 2 : Math.max(8, size * 0.06);
  return (
    <View accessibilityLabel={`${item?.title || item?.name || 'Playlist'} artwork`} style={[styles.cover, { width: size, height: size, borderRadius: radius, backgroundColor: palette[0] }, style]}>
      <View style={[styles.orbit, { width: size * 0.86, height: size * 0.86, borderRadius: size, backgroundColor: palette[1], top: size * 0.13, left: size * 0.25 }]} />
      <View style={[styles.orbitInner, { width: size * 0.48, height: size * 0.48, borderRadius: size, backgroundColor: palette[2], bottom: size * 0.11, left: size * 0.09 }]} />
      <View style={[styles.slash, { width: size * 0.15, height: size * 1.12, backgroundColor: `${palette[2]}88`, right: size * 0.25, top: -size * 0.06, transform: [{ rotate: '28deg' }] }]} />
      <Text style={[styles.motif, { fontSize: size * 0.42 }]}>{item?.motif || '✳'}</Text>
      <View style={styles.gloss} />
    </View>
  );
}

const styles = StyleSheet.create({
  cover: { overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  orbit: { position: 'absolute', opacity: 0.82 },
  orbitInner: { position: 'absolute', opacity: 0.88 },
  slash: { position: 'absolute', opacity: 0.22 },
  motif: { color: '#FFFFFF', fontWeight: '800', textShadowColor: '#00000055', textShadowRadius: 10 },
  gloss: { position: 'absolute', left: 0, right: 0, top: 0, height: '48%', backgroundColor: '#FFFFFF0B' },
});
