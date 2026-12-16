import React from 'react';
import { ScrollView, View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Artwork from '../components/Artwork';
import Chip from '../components/Chip';
import { artists, playlists, tracks } from '../data/music';
import { colors } from '../theme';

export default function LibraryScreen({ onPlay }) {
  const [filter, setFilter] = React.useState('Playlists');
  const [query, setQuery] = React.useState('');
  const list = filter === 'Artists' ? artists : filter === 'Albums' ? tracks : playlists;
  const filtered = list.filter((item) => `${item.title || item.name} ${item.subtitle || item.artist || ''}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>YOUR SPACE</Text>
          <Text style={styles.heading}>Your Library</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Add to library" style={styles.addButton}>
          <Ionicons name="add" size={25} color={colors.text} />
        </Pressable>
      </View>

      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color={colors.muted} />
        <TextInput value={query} onChangeText={setQuery} placeholder="Search in your library" placeholderTextColor={colors.subtle} style={styles.input} />
      </View>
      <View style={styles.filters}>
        {['Playlists', 'Artists', 'Albums'].map((item) => <Chip key={item} label={item} active={filter === item} onPress={() => setFilter(item)} />)}
      </View>

      <View style={styles.sortRow}>
        <Ionicons name="swap-vertical" size={15} color={colors.muted} />
        <Text style={styles.sortText}>Recently played</Text>
        <Ionicons name="grid-outline" size={17} color={colors.muted} style={{ marginLeft: 'auto' }} />
      </View>

      {filtered.map((item, index) => {
        const title = item.title || item.name;
        const subtitle = filter === 'Artists' ? 'Artist' : filter === 'Albums' ? item.artist : `${item.kind || 'Playlist'} • ${item.subtitle}`;
        return (
          <Pressable key={item.id} onPress={() => onPlay(filter === 'Artists' ? tracks.find((track) => track.artist === title) || tracks[index % tracks.length] : filter === 'Albums' ? item : tracks[index % tracks.length])} style={({ pressed }) => [styles.itemRow, pressed && { opacity: 0.7 }]}>
            <Artwork item={item} size={59} rounded={filter === 'Artists'} />
            <View style={styles.itemCopy}>
              <Text numberOfLines={1} style={styles.itemTitle}>{title}</Text>
              <Text numberOfLines={1} style={styles.itemSubtitle}>{subtitle}</Text>
            </View>
            <Ionicons name="ellipsis-horizontal" size={20} color={colors.muted} />
          </Pressable>
        );
      })}
      {filtered.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="library-outline" size={32} color={colors.subtle} />
          <Text style={styles.emptyTitle}>Nothing here yet</Text>
          <Text style={styles.emptyText}>Try a different name or switch categories.</Text>
        </View>
      ) : null}
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 19, paddingTop: 14, paddingBottom: 28 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  eyebrow: { color: colors.muted, fontSize: 9, fontWeight: '800', letterSpacing: 1.4, marginBottom: 4 },
  heading: { color: colors.text, fontSize: 28, fontWeight: '900', letterSpacing: -0.8 },
  addButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  searchBox: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 13, minHeight: 45, borderRadius: 8, backgroundColor: colors.surface },
  input: { flex: 1, color: colors.text, fontSize: 12, paddingVertical: 9, outlineStyle: 'none' },
  filters: { flexDirection: 'row', gap: 8, marginTop: 15 },
  sortRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 22, marginBottom: 7 },
  sortText: { color: colors.muted, fontSize: 11, fontWeight: '700' },
  itemRow: { minHeight: 76, flexDirection: 'row', alignItems: 'center', gap: 13, borderBottomWidth: 1, borderBottomColor: '#17221B' },
  itemCopy: { flex: 1 },
  itemTitle: { color: colors.text, fontSize: 13, fontWeight: '800', marginBottom: 5 },
  itemSubtitle: { color: colors.muted, fontSize: 10 },
  emptyState: { alignItems: 'center', paddingVertical: 46 },
  emptyTitle: { color: colors.text, fontSize: 14, fontWeight: '800', marginTop: 12 },
  emptyText: { color: colors.muted, fontSize: 10, marginTop: 5 },
});
