import React from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Artwork from '../components/Artwork';
import SectionHeader from '../components/SectionHeader';
import Chip from '../components/Chip';
import { playlists, tracks } from '../data/music';
import { colors } from '../theme';

export default function HomeScreen({ onPlay, onOpenLibrary }) {
  const { width } = useWindowDimensions();
  const [mood, setMood] = React.useState('All');
  const columns = width >= 900 ? 3 : 2;
  const tileWidth = `${100 / columns - (columns === 2 ? 1.4 : 1.8)}%`;

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>THURSDAY, DECEMBER 17</Text>
          <Text style={styles.greeting}>Good evening</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Your profile" style={styles.avatar}>
          <Text style={styles.avatarText}>P</Text>
        </Pressable>
      </View>

      <View style={styles.chips}>
        {['All', 'Music', 'Podcasts'].map((item) => <Chip key={item} label={item} active={mood === item} onPress={() => setMood(item)} />)}
      </View>

      <Pressable accessibilityRole="button" onPress={() => onPlay(tracks[0])} style={styles.hero}>
        <View style={styles.heroDecorOne} />
        <View style={styles.heroDecorTwo} />
        <View style={styles.heroCopy}>
          <Text style={styles.heroKicker}>YOUR DAILY SOUNDTRACK</Text>
          <Text style={styles.heroTitle}>A little more{'\n'}you, every day.</Text>
          <Text style={styles.heroSub}>Fresh picks for wherever you are.</Text>
          <View style={styles.heroButton}>
            <Ionicons name="play" size={14} color="#08120B" />
            <Text style={styles.heroButtonText}>Play now</Text>
          </View>
        </View>
        <Artwork item={playlists[0]} size={132} style={styles.heroArtwork} />
      </Pressable>

      <SectionHeader title="Made for your moment" action="See all" onAction={onOpenLibrary} />
      <View style={styles.quickGrid}>
        {playlists.slice(0, 6).map((playlist, index) => (
          <Pressable key={playlist.id} accessibilityRole="button" onPress={() => onPlay(tracks[index % tracks.length])} style={[styles.quickTile, { width: tileWidth }]}>
            <Artwork item={playlist} size={58} />
            <Text numberOfLines={2} style={styles.quickTitle}>{playlist.title}</Text>
            <View style={styles.quickPlay}><Ionicons name="play" size={15} color="#07130A" /></View>
          </Pressable>
        ))}
      </View>

      <SectionHeader title="Recently played" action="See all" onAction={onOpenLibrary} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
        {tracks.slice(0, 6).map((track) => (
          <Pressable key={track.id} onPress={() => onPlay(track)} style={styles.recentCard}>
            <Artwork item={track} size={142} />
            <Text numberOfLines={1} style={styles.recentTitle}>{track.album}</Text>
            <Text numberOfLines={1} style={styles.recentSubtitle}>{track.artist}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <SectionHeader title="Because you like a good mood" action="Explore" onAction={onOpenLibrary} />
      <View style={styles.featureRow}>
        <Artwork item={playlists[4]} size={76} />
        <View style={styles.featureCopy}>
          <Text style={styles.featureTitle}>Fresh Finds Friday</Text>
          <Text style={styles.featureSubtitle}>A few new favourites, picked for you.</Text>
          <Text style={styles.featureMeta}>UPDATED THIS WEEK</Text>
        </View>
        <Ionicons name="chevron-forward" size={19} color={colors.muted} />
      </View>
      <View style={{ height: 18 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 18, paddingTop: 10, paddingBottom: 30 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
  eyebrow: { color: colors.muted, fontSize: 9, fontWeight: '800', letterSpacing: 1.4, marginBottom: 5 },
  greeting: { color: colors.text, fontSize: 27, fontWeight: '900', letterSpacing: -0.8 },
  avatar: { width: 39, height: 39, borderRadius: 20, backgroundColor: '#D7A36A', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#F2D5B1' },
  avatarText: { color: '#28180E', fontWeight: '900', fontSize: 16 },
  chips: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  hero: { minHeight: 205, borderRadius: 19, overflow: 'hidden', backgroundColor: '#193B2B', padding: 19, justifyContent: 'center' },
  heroDecorOne: { position: 'absolute', width: 235, height: 235, borderRadius: 120, backgroundColor: '#2B6745', right: -58, top: -72, opacity: 0.6 },
  heroDecorTwo: { position: 'absolute', width: 145, height: 145, borderRadius: 80, backgroundColor: '#0C2519', right: 55, bottom: -96, opacity: 0.75 },
  heroCopy: { width: '66%', zIndex: 2 },
  heroKicker: { color: '#B7E8C6', fontSize: 8, letterSpacing: 1.3, fontWeight: '900', marginBottom: 8 },
  heroTitle: { color: '#F7FFF8', fontSize: 25, lineHeight: 28, letterSpacing: -0.9, fontWeight: '900' },
  heroSub: { color: '#D0E7D6', fontSize: 11, marginTop: 8, marginBottom: 14 },
  heroButton: { backgroundColor: colors.green, paddingHorizontal: 13, paddingVertical: 9, borderRadius: 20, alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 6 },
  heroButtonText: { color: '#07130A', fontWeight: '900', fontSize: 11 },
  heroArtwork: { position: 'absolute', right: 17, bottom: 27, transform: [{ rotate: '8deg' }], borderWidth: 3, borderColor: '#FFFFFF18' },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 9 },
  quickTile: { flexDirection: 'row', alignItems: 'center', minHeight: 60, backgroundColor: '#17211B', borderRadius: 8, overflow: 'hidden', paddingRight: 9 },
  quickTitle: { flex: 1, color: colors.text, fontSize: 11, lineHeight: 14, fontWeight: '800', paddingHorizontal: 9 },
  quickPlay: { position: 'absolute', right: 8, bottom: 7, width: 24, height: 24, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.green, opacity: 0 },
  horizontalList: { gap: 14, paddingRight: 18 },
  recentCard: { width: 142 },
  recentTitle: { color: colors.text, fontSize: 12, fontWeight: '800', marginTop: 9 },
  recentSubtitle: { color: colors.muted, fontSize: 10, marginTop: 4 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: '#111A14', padding: 11, borderRadius: 12 },
  featureCopy: { flex: 1 },
  featureTitle: { color: colors.text, fontSize: 13, fontWeight: '800', marginBottom: 4 },
  featureSubtitle: { color: colors.muted, fontSize: 10 },
  featureMeta: { color: '#7CA889', fontSize: 8, fontWeight: '800', letterSpacing: 1, marginTop: 7 },
});
