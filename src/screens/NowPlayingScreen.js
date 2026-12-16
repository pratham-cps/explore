import React from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Artwork from '../components/Artwork';
import { colors } from '../theme';

function RoundButton({ name, onPress, size = 24, color = colors.text, style }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} hitSlop={12} style={[styles.roundButton, style]}>
      <Ionicons name={name} size={size} color={color} />
    </Pressable>
  );
}

export default function NowPlayingScreen({ track, isPlaying, setIsPlaying, onNext, onPrevious, isLiked, onToggleLike, onBack }) {
  const { width, height } = useWindowDimensions();
  const artworkSize = Math.min(340, width - 68, height * 0.42);
  const [progress, setProgress] = React.useState(34);
  const [progressWidth, setProgressWidth] = React.useState(0);
  React.useEffect(() => setProgress(0), [track?.id]);

  const seekToPosition = (event) => {
    if (!progressWidth) return;
    const location = event.nativeEvent.locationX;
    setProgress(Math.max(0, Math.min(100, (location / progressWidth) * 100)));
  };

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.topBar}>
        <RoundButton name="chevron-down" onPress={onBack} size={25} />
        <View style={styles.source}>
          <Text style={styles.sourceKicker}>PLAYING FROM</Text>
          <Text style={styles.sourceTitle}>YOUR DAILY MIX</Text>
        </View>
        <RoundButton name="ellipsis-horizontal" onPress={() => {}} size={22} />
      </View>

      <View style={styles.artworkWrap}>
        <Artwork item={track} size={artworkSize} style={styles.largeArtwork} />
      </View>

      <View style={styles.trackInfo}>
        <View style={styles.trackCopy}>
          <Text numberOfLines={1} style={styles.trackTitle}>{track?.title || 'Midnight City Lights'}</Text>
          <Text numberOfLines={1} style={styles.artist}>{track?.artist || 'The Paper Moons'}</Text>
        </View>
        <RoundButton name={isLiked ? 'heart' : 'heart-outline'} onPress={onToggleLike} color={isLiked ? colors.green : colors.muted} size={25} />
      </View>

      <View style={styles.progressArea}>
        <Pressable
          accessibilityRole="adjustable"
          accessibilityLabel="Track progress"
          onPress={seekToPosition}
          onLayout={(event) => setProgressWidth(event.nativeEvent.layout.width)}
          style={styles.progressTrack}
        >
          <View pointerEvents="none" style={[styles.progressFill, { width: `${progress}%` }]} />
          <View pointerEvents="none" style={[styles.progressDot, { left: `${progress}%` }]} />
        </Pressable>
        <View style={styles.timeRow}>
          <Text style={styles.time}>1:18</Text>
          <Text style={styles.time}>{track?.duration || '3:42'}</Text>
        </View>
      </View>

      <View style={styles.controls}>
        <RoundButton name="shuffle" size={21} color={colors.green} onPress={() => {}} />
        <RoundButton name="play-skip-back" size={29} onPress={onPrevious} />
        <Pressable accessibilityRole="button" accessibilityLabel={isPlaying ? 'Pause' : 'Play'} onPress={() => setIsPlaying(!isPlaying)} style={styles.playButton}>
          <Ionicons name={isPlaying ? 'pause' : 'play'} size={27} color="#08120B" style={!isPlaying ? { marginLeft: 3 } : null} />
        </Pressable>
        <RoundButton name="play-skip-forward" size={29} onPress={onNext} />
        <RoundButton name="repeat" size={21} color={colors.muted} onPress={() => {}} />
      </View>

      <View style={styles.bottomTools}>
        <Pressable style={styles.tool}><Ionicons name="share-social-outline" size={18} color={colors.muted} /><Text style={styles.toolText}>Share</Text></Pressable>
        <Pressable style={styles.tool}><Ionicons name="list-outline" size={18} color={colors.muted} /><Text style={styles.toolText}>Queue</Text></Pressable>
        <Pressable style={styles.tool}><Ionicons name="bluetooth-outline" size={18} color={colors.muted} /><Text style={styles.toolText}>Devices</Text></Pressable>
      </View>
      <View style={styles.upNext}>
        <Text style={styles.upNextLabel}>UP NEXT</Text>
        <Text style={styles.upNextTitle}>A little more music, a little less noise.</Text>
        <Text style={styles.upNextSubtitle}>Your listening session is just getting started.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingHorizontal: 22, paddingTop: 10, paddingBottom: 25, backgroundColor: '#0D1711' },
  topBar: { height: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  roundButton: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center' },
  source: { alignItems: 'center', flex: 1 },
  sourceKicker: { color: colors.muted, fontSize: 8, fontWeight: '800', letterSpacing: 1.5 },
  sourceTitle: { color: colors.text, fontSize: 10, fontWeight: '900', letterSpacing: 1.1, marginTop: 4 },
  artworkWrap: { alignItems: 'center', justifyContent: 'center', paddingTop: 22, paddingBottom: 28 },
  largeArtwork: { borderRadius: 12, elevation: 12, shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 20, shadowOffset: { width: 0, height: 12 } },
  trackInfo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 14 },
  trackCopy: { flex: 1 },
  trackTitle: { color: colors.text, fontSize: 21, letterSpacing: -0.5, fontWeight: '900' },
  artist: { color: colors.muted, fontSize: 13, marginTop: 5 },
  progressArea: { paddingTop: 25, paddingBottom: 3 },
  progressTrack: { height: 4, backgroundColor: '#38443B', borderRadius: 3, overflow: 'visible' },
  progressFill: { height: 4, borderRadius: 3, backgroundColor: '#E9F0EA' },
  progressDot: { position: 'absolute', top: -4, width: 12, height: 12, borderRadius: 6, backgroundColor: '#F6F8F6', marginLeft: -6 },
  timeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 9 },
  time: { color: colors.muted, fontSize: 9, fontVariant: ['tabular-nums'] },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 18, paddingHorizontal: 3 },
  playButton: { width: 60, height: 60, borderRadius: 30, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center' },
  bottomTools: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', marginTop: 25, paddingBottom: 21, borderBottomWidth: 1, borderBottomColor: '#243129' },
  tool: { alignItems: 'center', gap: 5, minWidth: 64 },
  toolText: { color: colors.muted, fontSize: 9, fontWeight: '600' },
  upNext: { paddingTop: 18 },
  upNextLabel: { color: '#82B994', fontSize: 8, fontWeight: '900', letterSpacing: 1.4, marginBottom: 7 },
  upNextTitle: { color: colors.text, fontSize: 14, fontWeight: '800' },
  upNextSubtitle: { color: colors.muted, fontSize: 10, marginTop: 5 },
});
