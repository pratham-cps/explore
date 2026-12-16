import React from 'react';
import {View,Text,Pressable,StyleSheet,ScrollView,useWindowDimensions} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import Artwork from '../components/Artwork';
import {tracks} from '../data/music';
import {colors} from '../theme';
function formatTime(totalSeconds){const seconds=Math.max(0,Math.floor(totalSeconds||0));return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');}
function RoundButton({name,onPress,size=24,color=colors.text,active=false}) {
 return <Pressable accessibilityRole="button" onPress={onPress} hitSlop={10} style={styles.roundButton}><Ionicons name={name} size={size} color={active?colors.green:color}/></Pressable>;
}
export default function NowPlayingScreen({track,isPlaying,setIsPlaying,onNext,onPrevious,isLiked,onToggleLike,onBack,currentTime,onSeek}) {
 const {width}=useWindowDimensions();
 const [progressWidth,setProgressWidth]=React.useState(0);
 const [shuffle,setShuffle]=React.useState(false);
 const [repeat,setRepeat]=React.useState(0);
 const [volume,setVolume]=React.useState(72);
 const [volumeWidth,setVolumeWidth]=React.useState(110);
 const [showQueue,setShowQueue]=React.useState(false);
 const duration=track?.durationSeconds||222;
 const progress=Math.min(100,(currentTime/duration)*100);
 const desktop=width>=1180;
 const nextTracks=tracks.slice(1,4);
 const seek=event=>{if(!progressWidth)return;const position=event.nativeEvent.locationX;onSeek(Math.round(Math.max(0,Math.min(1,position/progressWidth))*duration));};
 const setVolumeFromEvent=event=>setVolume(Math.round(Math.max(0,Math.min(1,event.nativeEvent.locationX/volumeWidth))*100));
 return <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
  <View style={styles.topBar}><RoundButton name="chevron-down" onPress={onBack} size={25}/><View style={styles.source}><Text style={styles.sourceKicker}>NOW PLAYING FROM</Text><Text style={styles.sourceTitle}>YOUR DAILY MIX</Text></View><RoundButton name="ellipsis-horizontal" onPress={()=>setShowQueue(value=>!value)} size={22}/></View>
  <View style={[styles.mainPanel,desktop&&styles.desktopPanel]}>
   <View style={[styles.artworkWrap,desktop&&styles.desktopArtworkWrap]}><Artwork item={track} size={Math.min(360,width<760?width-68:360)} showLabel style={styles.largeArtwork}/></View>
   <View style={[styles.detailsPanel,desktop&&styles.detailsDesktop]}>
    <View style={styles.trackInfo}><View style={styles.trackCopy}><Text style={styles.playingLabel}>YOU'RE LISTENING TO</Text><Text numberOfLines={2} style={styles.trackTitle}>{track?.title||'Midnight City Lights'}</Text><Text numberOfLines={1} style={styles.artist}>{track?.artist||'The Paper Moons'}</Text></View><RoundButton name={isLiked?'heart':'heart-outline'} onPress={onToggleLike} color={isLiked?colors.green:colors.muted} size={26}/></View>
    <View style={styles.progressArea}><Pressable accessibilityRole="adjustable" accessibilityLabel="Track progress" onPress={seek} onLayout={event=>setProgressWidth(event.nativeEvent.layout.width)} style={styles.progressTrack}><View pointerEvents="none" style={[styles.progressFill,{width:progress+'%'}]}/><View pointerEvents="none" style={[styles.progressDot,{left:progress+'%'}]}/></Pressable><View style={styles.timeRow}><Text style={styles.time}>{formatTime(currentTime)}</Text><Text style={styles.time}>-{formatTime(duration-currentTime)}</Text></View></View>
    <View style={styles.controls}><RoundButton name="shuffle" size={20} active={shuffle} onPress={()=>setShuffle(value=>!value)}/><RoundButton name="play-skip-back" size={27} onPress={onPrevious}/><Pressable accessibilityRole="button" accessibilityLabel={isPlaying?'Pause':'Play'} onPress={()=>setIsPlaying(!isPlaying)} style={styles.playButton}><Ionicons name={isPlaying?'pause':'play'} size={29} color="#07110A" style={!isPlaying?{marginLeft:3}:null}/></Pressable><RoundButton name="play-skip-forward" size={27} onPress={onNext}/><RoundButton name="repeat" size={20} active={repeat>0} onPress={()=>setRepeat(value=>(value+1)%3)}/></View>
    <View style={styles.volumeRow}><Ionicons name="volume-low" size={17} color={colors.muted}/><Pressable onPress={setVolumeFromEvent} onLayout={event=>setVolumeWidth(event.nativeEvent.layout.width)} style={styles.volumeTrack}><View style={[styles.volumeFill,{width:volume+'%'}]}/></Pressable><Ionicons name="volume-high" size={17} color={colors.muted}/></View>
    <View style={styles.playerActions}><Pressable style={styles.action}><Ionicons name="phone-portrait-outline" size={17} color={colors.muted}/><Text style={styles.actionText}>Connect to a device</Text></Pressable><Pressable onPress={()=>setShowQueue(value=>!value)} style={styles.action}><Ionicons name="list-outline" size={17} color={colors.muted}/><Text style={styles.actionText}>Queue</Text></Pressable><Pressable style={styles.action}><Ionicons name="share-social-outline" size={17} color={colors.muted}/><Text style={styles.actionText}>Share</Text></Pressable></View>
   </View>
  </View>
  {showQueue?<View style={styles.queuePanel}><Text style={styles.queueHeading}>Next in queue</Text>{nextTracks.map(item=><Pressable key={item.id} onPress={onNext} style={styles.queueRow}><Artwork item={item} size={43}/><View style={{flex:1}}><Text style={styles.queueTitle}>{item.title}</Text><Text style={styles.queueArtist}>{item.artist}</Text></View><Text style={styles.queueDuration}>{item.duration}</Text></Pressable>)}</View>:<View style={styles.lyricsCard}><View style={styles.lyricsHeader}><View><Text style={styles.lyricsEyebrow}>THE FEELING BEHIND THE MUSIC</Text><Text style={styles.lyricsTitle}>Stay in the moment.</Text></View><Ionicons name="sparkles" size={21} color="#B5DCC0"/></View><Text style={styles.lyricsCopy}>Some songs are not just something you hear. They become the place you go back to.</Text></View>}
  <View style={{height:28}}/>
 </ScrollView>;
}
const styles=StyleSheet.create({
 content:{flexGrow:1,paddingHorizontal:21,paddingTop:10,paddingBottom:26,backgroundColor:'#101A13'},
 topBar:{height:56,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},
 roundButton:{width:40,height:40,alignItems:'center',justifyContent:'center'},source:{alignItems:'center',flex:1},
 sourceKicker:{color:'#9AA99E',fontSize:8,fontWeight:'900',letterSpacing:1.5},sourceTitle:{color:colors.text,fontSize:10,fontWeight:'900',letterSpacing:1.1,marginTop:4},
 mainPanel:{width:'100%',maxWidth:870,alignSelf:'center'},desktopPanel:{flexDirection:'row',alignItems:'center',gap:38,paddingTop:32,paddingHorizontal:24},
 artworkWrap:{alignItems:'center',justifyContent:'center',paddingTop:22,paddingBottom:29},desktopArtworkWrap:{flex:1,paddingTop:0,paddingBottom:0},
 largeArtwork:{borderRadius:9,elevation:13,shadowColor:'#000',shadowOpacity:.35,shadowRadius:24,shadowOffset:{width:0,height:15}},
 detailsPanel:{width:'100%',maxWidth:440,alignSelf:'center'},detailsDesktop:{flex:1,width:'auto',maxWidth:420},
 trackInfo:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:14},trackCopy:{flex:1},
 playingLabel:{color:'#8EAA96',fontSize:8,fontWeight:'900',letterSpacing:1.5,marginBottom:9},
 trackTitle:{color:colors.text,fontSize:22,letterSpacing:-.6,fontWeight:'900'},artist:{color:'#B3C2B7',fontSize:13,marginTop:6},
 progressArea:{paddingTop:28,paddingBottom:3},progressTrack:{height:4,backgroundColor:'#405044',borderRadius:3,overflow:'visible'},
 progressFill:{height:4,borderRadius:3,backgroundColor:'#FFFFFF'},progressDot:{position:'absolute',top:-4,width:12,height:12,borderRadius:6,backgroundColor:'#FFFFFF',marginLeft:-6},
 timeRow:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginTop:9},time:{color:'#A8B5AB',fontSize:9,fontVariant:['tabular-nums']},
 controls:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginTop:18,paddingHorizontal:3},
 playButton:{width:61,height:61,borderRadius:31,backgroundColor:colors.green,alignItems:'center',justifyContent:'center'},
 volumeRow:{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:10,marginTop:20},
 volumeTrack:{width:110,height:4,borderRadius:3,backgroundColor:'#405044',overflow:'hidden'},volumeFill:{height:4,backgroundColor:'#D6E5D9',borderRadius:3},
 playerActions:{flexDirection:'row',alignItems:'center',justifyContent:'space-around',marginTop:23,borderTopWidth:1,borderTopColor:'#2B3B2E',paddingTop:16},
 action:{alignItems:'center',gap:5},actionText:{color:'#A8B5AB',fontSize:9,fontWeight:'600'},
 lyricsCard:{maxWidth:870,width:'100%',alignSelf:'center',marginTop:32,padding:17,borderRadius:10,backgroundColor:'#1B2B20',borderWidth:1,borderColor:'#2C4432'},
 lyricsHeader:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},
 lyricsEyebrow:{color:'#9FC7A9',fontSize:8,fontWeight:'900',letterSpacing:1.4,marginBottom:6},lyricsTitle:{color:colors.text,fontSize:16,fontWeight:'900'},
 lyricsCopy:{color:'#C4D2C7',fontSize:11,lineHeight:17,marginTop:10,maxWidth:560},
 queuePanel:{width:'100%',maxWidth:870,alignSelf:'center',backgroundColor:'#19271D',borderRadius:10,padding:15,marginTop:28},
 queueHeading:{color:colors.text,fontSize:15,fontWeight:'900',marginBottom:8},
 queueRow:{flexDirection:'row',alignItems:'center',gap:11,minHeight:58},
 queueTitle:{color:colors.text,fontSize:11,fontWeight:'800',marginBottom:3},queueArtist:{color:colors.muted,fontSize:9},queueDuration:{color:colors.muted,fontSize:10}
});