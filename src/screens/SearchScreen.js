import React from 'react';
import { ScrollView, View, Text, TextInput, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Artwork from '../components/Artwork';
import TrackRow from '../components/TrackRow';
import Chip from '../components/Chip';
import { browseCategories, tracks } from '../data/music';
import { colors } from '../theme';

export default function SearchScreen({ onPlay }) {
  const [query, setQuery] = React.useState('');
  const [filter, setFilter] = React.useState('All');
  const { width } = useWindowDimensions();
  const columns = width >= 720 ? 3 : 2;
  const categoryWidth = `${100 / columns - 1.5}%`;
  const normalized = query.trim().toLowerCase();
  const results = tracks.filter((track) => {
    const matches = !normalized || `${track.title} ${track.artist} ${track.album}`.toLowerCase().includes(normalized);
    return matches && (filter === 'All' || filter === 'Songs');
  });

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Search</Text>
      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color="#172019" />
        <TextInput accessibilityLabel="Search songs, artists and albums" value={query} onChangeText={setQuery} placeholder="What do you want to play?" placeholderTextColor="#69756D" style={styles.input} returnKeyType="search" />
        {query.length > 0 ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Clear search" onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={19} color="#172019" />
          </Pressable>
        ) : null}
      </View>

      {normalized ? (
        <>
          <View style={styles.filters}>
            {['All', 'Songs'].map((item) => <Chip key={item} label={item} active={filter === item} onPress={() => setFilter(item)} />)}
          </View>
          <Text style={styles.sectionTitle}>{results.length ? 'Top results' : 'No matches yet'}</Text>
          {results.length ? results.map((track) => <TrackRow key={track.id} track={track} onPress={() => onPlay(track)} />) : (
            <View style={styles.emptyState}>
              <Ionicons name="musical-notes-outline" size={34} color={colors.subtle} />
              <Text style={styles.emptyTitle}>Try another search</Text>
              <Text style={styles.emptyText}>Search by song title, artist or album.</Text>
            </View>
          )}
        </>
      ) : (
        <>
          <Text style={styles.sectionTitle}>Browse all</Text>
          <View style={styles.categoryGrid}>
            {browseCategories.map((category) => (
              <Pressable key={category.id} onPress={() => { setQuery(category.title === 'Made for you' ? 'Mira' : category.title); setFilter('All'); }} style={[styles.categoryCard, { width: categoryWidth, backgroundColor: category.color }]}>
                <Text style={styles.categoryTitle}>{category.title}</Text>
                <View style={styles.categoryArtwork}>
                  <Artwork item={{ palette: [category.color, '#FFFFFF77', '#FFFFFFCC'], motif: category.motif }} size={72} />
                </View>
              </Pressable>
            ))}
          </View>
          <View style={styles.tipCard}>
            <View style={styles.tipIcon}><Ionicons name="sparkles" color={colors.green} size={18} /></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.tipTitle}>Not sure what to play?</Text>
              <Text style={styles.tipText}>Start with a mood. We’ll find the right sound.</Text>
            </View>
          </View>
        </>
      )}
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 19, paddingTop: 15, paddingBottom: 28 },
  heading: { color: colors.text, fontSize: 29, fontWeight: '900', letterSpacing: -0.8, marginBottom: 18 },
  searchBox: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#F5F7F5', borderRadius: 8, minHeight: 52, paddingHorizontal: 14 },
  input: { flex: 1, color: '#101711', fontSize: 13, paddingVertical: 10, outlineStyle: 'none' },
  sectionTitle: { color: colors.text, fontSize: 18, fontWeight: '900', marginTop: 25, marginBottom: 14, letterSpacing: -0.4 },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 11 },
  categoryCard: { height: 112, borderRadius: 10, overflow: 'hidden', padding: 12, justifyContent: 'flex-start' },
  categoryTitle: { color: '#FFFFFF', fontSize: 14, fontWeight: '900', maxWidth: '70%', zIndex: 2 },
  categoryArtwork: { position: 'absolute', right: -7, bottom: -11, transform: [{ rotate: '12deg' }] },
  filters: { flexDirection: 'row', gap: 8, marginTop: 16 },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 46 },
  emptyTitle: { color: colors.text, fontWeight: '800', fontSize: 15, marginTop: 13 },
  emptyText: { color: colors.muted, fontSize: 11, marginTop: 5 },
  tipCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#142019', padding: 15, borderRadius: 12, marginTop: 25 },
  tipIcon: { width: 34, height: 34, borderRadius: 17, backgroundColor: '#24432E', alignItems: 'center', justifyContent: 'center' },
  tipTitle: { color: colors.text, fontSize: 12, fontWeight: '800', marginBottom: 4 },
  tipText: { color: colors.muted, fontSize: 10 },
});
