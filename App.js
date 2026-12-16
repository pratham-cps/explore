import React from 'react';
import {View,Text,Pressable,SafeAreaView,StatusBar,StyleSheet,useWindowDimensions} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import HomeScreen from './src/screens/HomeScreen';
import SearchScreen from './src/screens/SearchScreen';
import LibraryScreen from './src/screens/LibraryScreen';
import NowPlayingScreen from './src/screens/NowPlayingScreen';
import BottomBar from './src/components/BottomBar';
import Sidebar from './src/components/Sidebar';
import Artwork from './src/components/Artwork';
import {tracks} from './src/data/music';
import {colors} from './src/theme';

function MiniPlayer({track,isPlaying,isLiked,currentTime,onToggle,onToggleLike,onNext,onOpen}) {
 const progress=Math.min(100,(currentTime/(track.durationSeconds||1))*100);
 return <View style={styles.miniPlayer}>
  <Pressable accessibilityRole="button" onPress={onOpen} style={styles.miniTrack}>
   <Artwork item={track} size={43}/>
   <View style={styles.miniCopy}><Text numberOfLines={1} style={styles.miniTitle}>{track.title}</Text><Text numberOfLines={1} style={styles.miniArtist}>{track.artist}</Text></View>
  </Pressable>
  <Pressable accessibilityRole="button" accessibilityLabel={isLiked?'Remove from liked songs':'Add to liked songs'} onPress={onToggleLike} hitSlop={8} style={styles.miniLike}><Ionicons name={isLiked?'heart':'heart-outline'} size={17} color={isLiked?colors.green:colors.muted}/></Pressable>
  <Pressable accessibilityRole="button" accessibilityLabel={isPlaying?'Pause playback':'Start playback'} onPress={onToggle} hitSlop={8} style={styles.miniControl}><Ionicons name={isPlaying?'pause':'play'} size={19} color={colors.text}/></Pressable>
  <Pressable accessibilityRole="button" accessibilityLabel="Next track" onPress={onNext} hitSlop={8} style={styles.miniControl}><Ionicons name="play-skip-forward" size={18} color={colors.text}/></Pressable>
  <View style={styles.miniProgress}><View style={[styles.miniProgressFill,{width:progress+'%'}]}/></View>
 </View>;
}
export default function App() {
 const {width}=useWindowDimensions();
 const desktop=width>=900;
 const [activeTab,setActiveTab]=React.useState('Home');
 const [currentTrack,setCurrentTrack]=React.useState(tracks[0]);
 const [isPlaying,setIsPlaying]=React.useState(false);
 const [isNowPlaying,setIsNowPlaying]=React.useState(false);
 const [currentTime,setCurrentTime]=React.useState(0);
 const [likedTrackIds,setLikedTrackIds]=React.useState(['t2']);
 const playTrack=track=>{setCurrentTrack(track);setCurrentTime(0);setIsPlaying(true);setIsNowPlaying(true);};
 const changeTrack=(direction=1)=>{
  const index=tracks.findIndex(track=>track.id===currentTrack?.id);
  const nextIndex=(index+direction+tracks.length)%tracks.length;
  setCurrentTrack(tracks[nextIndex]);setCurrentTime(0);setIsPlaying(true);
 };
 const toggleLike=(trackId=currentTrack.id)=>setLikedTrackIds(current=>current.includes(trackId)?current.filter(id=>id!==trackId):[...current,trackId]);
 const togglePlayback=()=>{if(!isPlaying&&currentTime>=currentTrack.durationSeconds)setCurrentTime(0);setIsPlaying(value=>!value);};
 React.useEffect(()=>{
  if(!isPlaying||!isNowPlaying)return undefined;
  const timer=setInterval(()=>{
   setCurrentTime(value=>{
    const duration=currentTrack.durationSeconds||220;
    if(value+1>=duration){setIsPlaying(false);return duration;}
    return value+1;
   });
  },1000);
  return ()=>clearInterval(timer);
 },[isPlaying,isNowPlaying,currentTrack.id]);
 const selectTab=tab=>{setIsNowPlaying(false);setActiveTab(tab);};
 const renderScreen=()=>{
  if(isNowPlaying)return <NowPlayingScreen track={currentTrack} isPlaying={isPlaying} setIsPlaying={togglePlayback} onNext={()=>changeTrack(1)} onPrevious={()=>changeTrack(-1)} isLiked={likedTrackIds.includes(currentTrack.id)} onToggleLike={()=>toggleLike()} onBack={()=>setIsNowPlaying(false)} currentTime={currentTime} onSeek={setCurrentTime}/>;
  if(activeTab==='Search')return <SearchScreen onPlay={playTrack}/>;
  if(activeTab==='Library')return <LibraryScreen onPlay={playTrack} likedTrackIds={likedTrackIds}/>;
  return <HomeScreen onPlay={playTrack} onOpenLibrary={()=>setActiveTab('Library')}/>;
 };
 return <SafeAreaView style={styles.safeArea}><StatusBar barStyle="light-content" backgroundColor={colors.background}/><View style={[styles.appShell,desktop&&styles.desktopShell]}>
  {desktop?<Sidebar activeTab={activeTab} onSelect={selectTab}/>:null}
  <View style={styles.mainColumn}><View style={styles.screen}>{renderScreen()}</View>
   {!isNowPlaying?<><MiniPlayer track={currentTrack} isPlaying={isPlaying} isLiked={likedTrackIds.includes(currentTrack.id)} currentTime={currentTime} onToggle={togglePlayback} onToggleLike={()=>toggleLike()} onNext={()=>changeTrack(1)} onOpen={()=>setIsNowPlaying(true)}/>{!desktop?<BottomBar activeTab={activeTab} onSelect={selectTab}/>:null}</>:null}
  </View>
 </View></SafeAreaView>;
}
const styles=StyleSheet.create({
 safeArea:{flex:1,backgroundColor:'#000000'},appShell:{flex:1,width:'100%',backgroundColor:colors.background},
 desktopShell:{flexDirection:'row',maxWidth:1600,alignSelf:'center',borderLeftWidth:1,borderRightWidth:1,borderColor:'#252525'},
 mainColumn:{flex:1,minWidth:0,backgroundColor:colors.base},screen:{flex:1,minHeight:0},
 miniPlayer:{height:62,marginHorizontal:9,marginBottom:5,borderRadius:7,backgroundColor:'#242424',flexDirection:'row',alignItems:'center',paddingHorizontal:10,gap:11,overflow:'hidden'},
 miniTrack:{flex:1,minWidth:0,flexDirection:'row',alignItems:'center',gap:11},
 miniCopy:{flex:1,minWidth:0},miniTitle:{color:colors.text,fontSize:11,fontWeight:'800',marginBottom:4},
 miniArtist:{color:colors.muted,fontSize:9},miniLike:{width:25,alignItems:'center',justifyContent:'center'},
 miniControl:{width:29,height:42,alignItems:'center',justifyContent:'center'},
 miniProgress:{height:2,width:'35%',backgroundColor:'#505050',position:'absolute',left:0,bottom:0},
 miniProgressFill:{height:2,backgroundColor:colors.green}
});