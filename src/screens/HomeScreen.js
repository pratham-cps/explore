import React from 'react';
import {ScrollView,View,Text,Pressable,StyleSheet,useWindowDimensions} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import Artwork from '../components/Artwork';
import SectionHeader from '../components/SectionHeader';
import Chip from '../components/Chip';
import TrackRow from '../components/TrackRow';
import {playlists,tracks} from '../data/music';
import {colors} from '../theme';

export default function HomeScreen({onPlay,onOpenLibrary}) {
 const {width}=useWindowDimensions();
 const [filter,setFilter]=React.useState('All');
 const columns=width>=1050?3:2;
 const tileWidth=100/columns-(columns===2?1.2:1.3);
 const rotation=[tracks[1],tracks[0],tracks[3],tracks[2]];
 const hour=new Date().getHours();
 const greeting=hour<12?'Good morning':hour<18?'Good afternoon':'Good evening';
 return <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.content,width>=950&&styles.wideContent]}>
  <View style={styles.topLine}>
   <View style={styles.greetingBlock}><Text style={styles.eyebrow}>YOUR SOUND, YOUR SPACE</Text><Text style={styles.greeting}>{greeting}</Text><Text style={styles.subGreeting}>A little discovery goes a long way.</Text></View>
   <View style={styles.topActions}><Pressable style={styles.iconButton}><Ionicons name="notifications-outline" size={19} color={colors.text}/></Pressable><Pressable style={styles.iconButton}><Ionicons name="time-outline" size={19} color={colors.text}/></Pressable><View style={styles.avatar}><Text style={styles.avatarText}>P</Text></View></View>
  </View>
  <View style={styles.filters}>{['All','Music','Podcasts'].map(value=><Chip key={value} label={value} active={filter===value} onPress={()=>setFilter(value)}/>)}</View>
  <Pressable onPress={()=>onPlay(tracks[0])} style={styles.hero}>
   <View style={styles.heroGlow}/>
   <View style={styles.heroLeft}>
    <View style={styles.heroTag}><View style={styles.heroDot}/><Text style={styles.heroTagText}>EDITOR'S PICK · 2026</Text></View>
    <Text style={styles.heroTitle}>Find your{ '\n' }next favourite.</Text>
    <Text style={styles.heroDescription}>A handpicked mix of sounds for wherever the day takes you.</Text>
    <View style={styles.heroCta}><Ionicons name="play" size={13} color="#061008"/><Text style={styles.heroCtaText}>Start listening</Text></View>
   </View>
   <View style={styles.heroArtWrap}><Artwork item={tracks[0]} size={width>=700?208:148} showLabel style={styles.heroArt}/><View style={styles.heroSticker}><Ionicons name="sparkles" color="#101010" size={13}/><Text style={styles.heroStickerText}>MADE FOR YOU</Text></View></View>
  </Pressable>
  <SectionHeader title="Jump back in" action="View library" onAction={onOpenLibrary}/>
  <View style={styles.quickGrid}>{playlists.slice(0,6).map((playlist,index)=><Pressable key={playlist.id} onPress={()=>onPlay(tracks[index%tracks.length])} style={({pressed})=>[styles.quickTile,{width:(tileWidth)+'%'},pressed&&styles.pressed]}><Artwork item={playlist} size={62}/><View style={styles.quickCopy}><Text numberOfLines={2} style={styles.quickTitle}>{playlist.title}</Text><Text numberOfLines={1} style={styles.quickSub}>{playlist.kind}</Text></View><View style={styles.quickPlay}><Ionicons name="play" size={15} color="#07130A"/></View></Pressable>)}</View>
  <SectionHeader title="Made for your days" subtitle="Picked from what you have been listening to" action="Show all" onAction={onOpenLibrary}/>
  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cardsRow}>{playlists.map((playlist,index)=><Pressable key={playlist.id} onPress={()=>onPlay(tracks[index%tracks.length])} style={({pressed})=>[styles.musicCard,pressed&&styles.cardPressed]}><View style={styles.cardArtWrap}><Artwork item={playlist} size={154} showLabel/><View style={styles.cardPlay}><Ionicons name="play" size={19} color="#07130A"/></View></View><Text numberOfLines={1} style={styles.cardTitle}>{playlist.title}</Text><Text numberOfLines={2} style={styles.cardSubtitle}>{playlist.subtitle}</Text></Pressable>)}</ScrollView>
  <SectionHeader title="Your heavy rotation" subtitle="The tracks you keep coming back to" action="See all" onAction={onOpenLibrary}/>
  <View style={styles.rotationGrid}>{rotation.map((track,index)=><View key={track.id} style={styles.rotationItem}><TrackRow track={track} index={index} compact onPress={()=>onPlay(track)}/></View>)}</View>
  <SectionHeader title="Made to match your mood" action="Explore" onAction={onOpenLibrary}/>
  <View style={styles.moodGrid}>{[{title:'Late night',color:'#1D3556',icon:'moon'},{title:'Feel good',color:'#8E5C29',icon:'sunny'},{title:'Deep focus',color:'#27634D',icon:'aperture'},{title:'Slow down',color:'#63415D',icon:'water'}].map(mood=><Pressable key={mood.title} onPress={()=>onPlay(tracks[2])} style={[styles.moodCard,{backgroundColor:mood.color}]}><Text style={styles.moodTitle}>{mood.title}</Text><Ionicons name={mood.icon} size={30} color="#FFFFFF" style={styles.moodIcon}/></Pressable>)}</View>
  <View style={{height:30}}/>
 </ScrollView>;
}
const styles=StyleSheet.create({
 content:{paddingHorizontal:19,paddingTop:22,paddingBottom:28},wideContent:{paddingHorizontal:28,maxWidth:1120,width:'100%',alignSelf:'center'},
 topLine:{flexDirection:'row',justifyContent:'space-between',alignItems:'flex-start',marginBottom:20},greetingBlock:{flex:1},
 eyebrow:{color:'#8D9A91',fontSize:9,fontWeight:'900',letterSpacing:1.8,marginBottom:7},
 greeting:{color:colors.text,fontSize:31,fontWeight:'900',letterSpacing:-1.1},subGreeting:{color:colors.muted,fontSize:11,marginTop:6},
 topActions:{flexDirection:'row',alignItems:'center',gap:8},iconButton:{width:34,height:34,borderRadius:17,backgroundColor:'#242424',alignItems:'center',justifyContent:'center'},
 avatar:{width:35,height:35,borderRadius:18,marginLeft:4,backgroundColor:'#C88A60',borderWidth:2,borderColor:'#F1D5BF',alignItems:'center',justifyContent:'center'},
 avatarText:{color:'#26160F',fontWeight:'900',fontSize:13},filters:{flexDirection:'row',gap:8,marginBottom:21},
 hero:{minHeight:232,borderRadius:14,overflow:'hidden',backgroundColor:'#153A2A',flexDirection:'row',alignItems:'center',paddingLeft:22,paddingRight:13,paddingVertical:17},
 heroGlow:{position:'absolute',width:330,height:330,borderRadius:180,backgroundColor:'#2B6747',right:-110,top:-135,opacity:.48},
 heroLeft:{flex:1,zIndex:2,minWidth:0},heroTag:{flexDirection:'row',alignItems:'center',gap:7,marginBottom:12},
 heroDot:{width:6,height:6,borderRadius:3,backgroundColor:colors.green},heroTagText:{color:'#C5EBD1',fontSize:8,fontWeight:'900',letterSpacing:1.5},
 heroTitle:{color:'#FFFFFF',fontSize:30,lineHeight:32,fontWeight:'900',letterSpacing:-1.2},
 heroDescription:{maxWidth:275,color:'#D6E8DA',fontSize:11,lineHeight:17,marginTop:9,marginBottom:16},
 heroCta:{height:35,alignSelf:'flex-start',paddingHorizontal:14,borderRadius:99,backgroundColor:colors.green,flexDirection:'row',alignItems:'center',gap:7},
 heroCtaText:{color:'#061008',fontSize:10,fontWeight:'900'},heroArtWrap:{alignItems:'center',justifyContent:'center',marginLeft:8},
 heroArt:{transform:[{rotate:'7deg'}],borderWidth:2,borderColor:'#FFFFFF35'},
 heroSticker:{position:'absolute',bottom:-1,right:-6,backgroundColor:'#F0D36F',paddingHorizontal:8,paddingVertical:6,borderRadius:3,flexDirection:'row',gap:4,alignItems:'center',transform:[{rotate:'-5deg'}]},
 heroStickerText:{color:'#17130A',fontSize:7,fontWeight:'900',letterSpacing:.7},
 quickGrid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',rowGap:9},
 quickTile:{minHeight:62,backgroundColor:'#242424',borderRadius:5,flexDirection:'row',alignItems:'center',overflow:'hidden',paddingRight:9},
 pressed:{opacity:.8},quickCopy:{flex:1,minWidth:0,paddingHorizontal:10},
 quickTitle:{color:colors.text,fontSize:11,fontWeight:'800',lineHeight:15},quickSub:{color:'#A7A7A7',fontSize:8,marginTop:4},
 quickPlay:{position:'absolute',right:10,width:29,height:29,borderRadius:16,backgroundColor:colors.green,alignItems:'center',justifyContent:'center',elevation:5,opacity:0},
 cardsRow:{gap:17,paddingBottom:4,paddingRight:16},musicCard:{width:154,padding:10,borderRadius:9,backgroundColor:'#181818'},
 cardPressed:{backgroundColor:'#242424'},cardArtWrap:{position:'relative'},cardPlay:{position:'absolute',width:39,height:39,borderRadius:20,backgroundColor:colors.green,right:9,bottom:8,alignItems:'center',justifyContent:'center',elevation:5},
 cardTitle:{color:colors.text,fontSize:12,fontWeight:'900',marginTop:12},cardSubtitle:{color:colors.muted,fontSize:10,lineHeight:14,marginTop:5},
 rotationGrid:{flexDirection:'row',flexWrap:'wrap',marginHorizontal:-7},rotationItem:{width:'50%',paddingHorizontal:4},
 moodGrid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',rowGap:10},
 moodCard:{width:'48.8%',minHeight:88,borderRadius:8,overflow:'hidden',padding:13,justifyContent:'space-between'},
 moodTitle:{color:'#FFFFFF',fontSize:13,fontWeight:'900'},moodIcon:{alignSelf:'flex-end',opacity:.65,transform:[{rotate:'-15deg'}]}
});