import React from 'react';
import { View, Text, Pressable, SafeAreaView, StatusBar, StyleSheet, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from './src/screens/HomeScreen';
import SearchScreen from './src/screens/SearchScreen';
import LibraryScreen from './src/screens/LibraryScreen';
import NowPlayingScreen from './src/screens/NowPlayingScreen';
import BottomBar from './src/components/BottomBar';
import Artwork from './src/components/Artwork';
import { tracks } from './src/data/music';
import { colors } from './src/theme';

export default function App() {
  const { width } = useWindowDimensions();
  const [activeTab, setActiveTab] = React.useState('Home');
  const [currentTrack, setCurrentTrack] = React.useState(tracks[0]);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [isNowPlaying, setIsNowPlaying] = React.useState(false);
  const [likedTrackIds, setLikedTrackIds] = React.useState(['t2']);

  const playTrack = (track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
    setIsNowPlaying(true);
  };

  const changeTrack = (direction = 1) => {
    const index = tracks.findIndex((track) => track.id === currentTrack?.id);
    const nextIndex = (index + direction + tracks.length) % tracks.length;
    setCurrentTrack(tracks[nextIndex]);
    setIsPlaying(true);
  };

  const toggleLike = () => {
    setLikedTrackIds((current) => current.includes(currentTrack.id)
      ? current.filter((id) => id !== currentTrack.id)
      : [...current, currentTrack.id]);
  };

  const renderScreen = () => {
    if (isNowPlaying) {
      return (
        <NowPlayingScreen
          track={currentTrack}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          onNext={() => changeTrack(1)}
          onPrevious={() => changeTrack(-1)}
          isLiked={likedTrackIds.includes(currentTrack.id)}
          onToggleLike={toggleLike}
          onBack={() => setIsNowPlaying(false)}
        />
      );
    }

    if (activeTab === 'Search') return <SearchScreen onPlay={playTrack} />;
    if (activeTab === 'Library') return <LibraryScreen onPlay={playTrack} />;
    return <HomeScreen onPlay={playTrack} onOpenLibrary={() => setActiveTab('Library')} />;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={isNowPlaying ? '#0D1711' : colors.background} />
      <View style={[styles.appShell, width >= 900 && styles.desktopShell]}>
        <View style={styles.screen}>{renderScreen()}</View>
        {!isNowPlaying ? (
          <>
            <Pressable accessibilityRole="button" onPress={() => setIsNowPlaying(true)} style={styles.miniPlayer}>
              <Artwork item={currentTrack} size={39} />
              <View style={styles.miniCopy}>
                <Text numberOfLines={1} style={styles.miniTitle}>{currentTrack.title}</Text>
                <Text numberOfLines={1} style={styles.miniArtist}>{currentTrack.artist}</Text>
              </View>
              <Pressable accessibilityRole="button" accessibilityLabel={isPlaying ? 'Pause playback' : 'Start playback'} onPress={() => setIsPlaying(!isPlaying)} hitSlop={10} style={styles.miniControl}>
                <Ionicons name={isPlaying ? 'pause' : 'play'} size={20} color={colors.text} />
              </Pressable>
              <Pressable accessibilityRole="button" accessibilityLabel="Next track" onPress={() => changeTrack(1)} hitSlop={10} style={styles.miniControl}>
                <Ionicons name="play-skip-forward" size={19} color={colors.text} />
              </Pressable>
              <View style={styles.miniProgress} />
            </Pressable>
            <BottomBar activeTab={activeTab} onSelect={setActiveTab} />
          </>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  appShell: { flex: 1, width: '100%', alignSelf: 'center', backgroundColor: colors.background },
  desktopShell: { maxWidth: 760, borderLeftWidth: 1, borderRightWidth: 1, borderColor: '#18231C' },
  screen: { flex: 1, minHeight: 0 },
  miniPlayer: { height: 57, marginHorizontal: 8, marginBottom: 4, borderRadius: 8, backgroundColor: '#254B34', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 9, gap: 10, overflow: 'hidden' },
  miniCopy: { flex: 1, minWidth: 0 },
  miniTitle: { color: '#FFFFFF', fontSize: 11, fontWeight: '800', marginBottom: 3 },
  miniArtist: { color: '#C4D8C9', fontSize: 9 },
  miniControl: { width: 30, height: 40, alignItems: 'center', justifyContent: 'center' },
  miniProgress: { height: 2, width: '35%', backgroundColor: colors.green, position: 'absolute', left: 0, bottom: 0 },
});
