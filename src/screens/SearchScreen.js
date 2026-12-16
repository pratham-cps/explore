import React from 'react';
import {ScrollView,View,Text,TextInput,Pressable,StyleSheet,useWindowDimensions} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import TrackRow from '../components/TrackRow';
import Chip from '../components/Chip';
import {browseCategories,tracks} from '../data/music';
import {colors} from '../theme';
export default function SearchScreen({onPlay}) {
 const [query,setQuery]=React.useState('');
 const [filter,setFilter]=React.useState('All');
 const {width}=useWindowDimensions();
 const columns=width>=1100?4:width>=700?3:2;
 const tileWidth=100/columns-1.2;
 const normalized=query.trim().toLowerCase();
 const results=tracks.filter(track=>!normalized||(track.title+' '+track.artist+' '+track.album).toLowerCase().includes(normalized));
 return <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.content,width>=950&&styles.wideContent]}>
  <View style={styles.topRow}><View><Text style={styles.eyebrow}>FIND YOUR NEXT FAVOURITE</Text><Text style={styles.heading}>Search</Text></View><Pressable style={styles.profileButton}><Ionicons name="person-outline" size={19} color={colors.text}/></Pressable></View>
  <View style={styles.searchBox}><Ionicons name="search" size={21} color="#161616"/><TextInput accessibilityLabel="Search songs, artists, albums and playlists" value={query} onChangeText={setQuery} placeholder="What do you want to listen to?" placeholderTextColor="#777777" style={styles.input} returnKeyType="search"/>{query.length>0?<Pressable accessibilityRole="button" accessibilityLabel="Clear search" onPress={()=>setQuery('')}><Ionicons name="close-circle" size={20} color="#555555"/></Pressable>:null}</View>
  {normalized?<>
   <View style={styles.filterRow}>{['All','Songs','Artists','Albums'].map(item=><Chip compact key={item} label={item} active={filter===item} onPress={()=>setFilter(item)}/>)}</View>
   <Text style={styles.sectionTitle}>{results.length?'Top results':'No results found'}</Text>
   {results.length?results.slice(0,8).map((track,index)=><TrackRow key={track.id} track={track} index={index} onPress={()=>onPlay(track)}/>):<View style={styles.emptyState}><View style={styles.emptyIcon}><Ionicons name="search" size={25} color={colors.muted}/></View><Text style={styles.emptyTitle}>Nothing came up for “{query}”</Text><Text style={styles.emptyText}>Try a title, artist name or album instead.</Text></View>}
  </>:<>
   <View style={styles.sectionHead}><Text style={styles.sectionTitle}>Browse all</Text><Text style={styles.sectionCaption}>EXPLORE BY SOUND</Text></View>
   <View style={styles.categoryGrid}>{browseCategories.map((category,index)=><Pressable key={category.id} onPress={()=>setQuery(category.query)} style={({pressed})=>[styles.categoryCard,{width:tileWidth+'%',backgroundColor:category.color},pressed&&styles.pressed]}><Text style={styles.categoryTitle}>{category.title}</Text><Text style={styles.categoryIndex}>0{index+1}</Text><View style={styles.categoryOrb}/><View style={styles.categoryOrbSmall}/><Text style={styles.categoryMotif}>{category.motif}</Text></Pressable>)}</View>
   <View style={styles.discoverCard}><View style={styles.discoverIcon}><Ionicons name="sparkles" color={colors.green} size={20}/></View><View style={styles.discoverCopy}><Text style={styles.discoverTitle}>Follow the feeling.</Text><Text style={styles.discoverSubtitle}>Search is a good place to start, but the best songs find you unexpectedly.</Text></View><Ionicons name="arrow-up-right" size={18} color={colors.muted}/></View>
  </>}
  <View style={{height:28}}/>
 </ScrollView>;
}
const styles=StyleSheet.create({
 content:{paddingHorizontal:19,paddingTop:22,paddingBottom:30},wideContent:{paddingHorizontal:28,maxWidth:1120,width:'100%',alignSelf:'center'},
 topRow:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:20},
 eyebrow:{color:'#8B8B8B',fontSize:9,fontWeight:'900',letterSpacing:1.6,marginBottom:6},
 heading:{color:colors.text,fontSize:31,fontWeight:'900',letterSpacing:-1},
 profileButton:{width:36,height:36,borderRadius:18,backgroundColor:'#242424',alignItems:'center',justifyContent:'center'},
 searchBox:{minHeight:54,flexDirection:'row',alignItems:'center',gap:12,borderRadius:7,backgroundColor:'#FFFFFF',paddingHorizontal:15},
 input:{flex:1,color:'#151515',fontSize:13,paddingVertical:11,outlineStyle:'none'},
 sectionHead:{flexDirection:'row',justifyContent:'space-between',alignItems:'baseline',marginTop:28,marginBottom:15},
 sectionTitle:{color:colors.text,fontSize:20,fontWeight:'900',marginTop:26,marginBottom:13},
 sectionCaption:{color:colors.subtle,fontSize:8,fontWeight:'900',letterSpacing:1.2},
 categoryGrid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',rowGap:12},
 categoryCard:{minHeight:132,borderRadius:8,overflow:'hidden',padding:13,justifyContent:'space-between'},
 categoryTitle:{color:'#FFFFFF',fontSize:15,fontWeight:'900',maxWidth:'82%',zIndex:2},
 categoryIndex:{color:'#FFFFFFA0',fontSize:9,fontWeight:'800',letterSpacing:1},
 categoryOrb:{position:'absolute',width:105,height:105,borderRadius:55,backgroundColor:'#FFFFFF24',right:-24,bottom:-23},
 categoryOrbSmall:{position:'absolute',width:72,height:72,borderRadius:40,backgroundColor:'#00000022',right:-7,bottom:-29},
 categoryMotif:{position:'absolute',right:8,bottom:7,color:'#FFFFFF',opacity:.9,fontSize:42,fontWeight:'900',transform:[{rotate:'-15deg'}]},
 pressed:{opacity:.78},filterRow:{flexDirection:'row',flexWrap:'wrap',gap:8,marginTop:17},
 emptyState:{alignItems:'center',justifyContent:'center',paddingVertical:52},emptyIcon:{width:55,height:55,borderRadius:28,backgroundColor:'#242424',alignItems:'center',justifyContent:'center'},
 emptyTitle:{color:colors.text,fontSize:14,fontWeight:'800',marginTop:14},emptyText:{color:colors.muted,fontSize:11,marginTop:6},
 discoverCard:{flexDirection:'row',alignItems:'center',gap:13,backgroundColor:'#1A1A1A',borderRadius:9,padding:15,marginTop:26},
 discoverIcon:{width:38,height:38,borderRadius:19,backgroundColor:'#213D2A',alignItems:'center',justifyContent:'center'},
 discoverCopy:{flex:1},discoverTitle:{color:colors.text,fontSize:12,fontWeight:'900',marginBottom:5},discoverSubtitle:{color:colors.muted,fontSize:10,lineHeight:15}
});