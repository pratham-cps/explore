import React from 'react';
import {ScrollView,View,Text,TextInput,Pressable,StyleSheet} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import Artwork from '../components/Artwork';
import Chip from '../components/Chip';
import {artists,playlists,tracks} from '../data/music';
import {colors} from '../theme';
export default function LibraryScreen({onPlay,likedTrackIds=[]}) {
 const [filter,setFilter]=React.useState('Playlists');
 const [query,setQuery]=React.useState('');
 const [customPlaylists,setCustomPlaylists]=React.useState([]);
 const [sort,setSort]=React.useState('Recently played');
 const source=filter==='Artists'?artists:filter==='Albums'?tracks:[...customPlaylists,...playlists];
 const filtered=source.filter(item=>(item.title||item.name).toLowerCase().includes(query.toLowerCase()));
 const createPlaylist=()=>{
  const number=customPlaylists.length+1;
  setCustomPlaylists(current=>[{id:'custom-'+number,title:'My Playlist #'+number,subtitle:'Created just now',kind:'Playlist',palette:['#294C3A','#7FBF91','#DCEFCB'],motif:'✳',artwork:'green'},...current]);
  setFilter('Playlists');setQuery('');
 };
 return <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
  <View style={styles.header}><View><Text style={styles.eyebrow}>ALL THE THINGS YOU LOVE</Text><Text style={styles.heading}>Your Library</Text></View><View style={styles.headerActions}><Pressable onPress={createPlaylist} accessibilityRole="button" accessibilityLabel="Create playlist" style={styles.headerButton}><Ionicons name="add" size={23} color={colors.text}/></Pressable><Pressable style={styles.headerButton}><Ionicons name="search" size={19} color={colors.text}/></Pressable></View></View>
  <View style={styles.filters}>{['Playlists','Artists','Albums'].map(item=><Chip key={item} label={item} compact active={filter===item} onPress={()=>setFilter(item)}/>)}</View>
  <View style={styles.searchBox}><Ionicons name="search" size={17} color={colors.muted}/><TextInput value={query} onChangeText={setQuery} placeholder="Find in your library" placeholderTextColor={colors.subtle} style={styles.input}/>{query?<Pressable onPress={()=>setQuery('')}><Ionicons name="close-circle" size={17} color={colors.muted}/></Pressable>:null}</View>
  <Pressable onPress={()=>onPlay(tracks.find(track=>likedTrackIds.includes(track.id))||tracks[1])} style={styles.likedCard}><View style={styles.likedArtwork}><Ionicons name="heart" size={25} color="#FFFFFF"/></View><View style={styles.likedCopy}><Text style={styles.likedTitle}>Liked Songs</Text><Text style={styles.likedSubtitle}>{likedTrackIds.length} saved songs · Playlist</Text></View><View style={styles.likedPlay}><Ionicons name="play" size={17} color="#07130A"/></View></Pressable>
  <View style={styles.sortRow}><Pressable onPress={()=>setSort(value=>value==='Recently played'?'Alphabetical':'Recently played')} style={styles.sortButton}><Ionicons name="swap-vertical" size={15} color={colors.muted}/><Text style={styles.sortText}>{sort}</Text><Ionicons name="chevron-down" size={12} color={colors.muted}/></Pressable><Text style={styles.count}>{filtered.length} ITEMS</Text></View>
  {filtered.map((item,index)=>{
   const title=item.title||item.name;
   const subtitle=filter==='Artists'?'Artist':filter==='Albums'?item.artist:(item.kind||'Playlist')+' · '+(item.subtitle||'Made for you');
   return <Pressable key={item.id} onPress={()=>onPlay(filter==='Artists'?tracks.find(track=>track.artist===title)||tracks[index%tracks.length]:filter==='Albums'?item:tracks[index%tracks.length])} style={({pressed})=>[styles.itemRow,pressed&&styles.itemPressed]}><Artwork item={item} size={59} rounded={filter==='Artists'}/><View style={styles.itemCopy}><Text numberOfLines={1} style={styles.itemTitle}>{title}</Text><Text numberOfLines={1} style={styles.itemSubtitle}>{subtitle}</Text></View><Ionicons name="ellipsis-horizontal" size={19} color={colors.subtle}/></Pressable>;
  })}
  {filtered.length===0?<View style={styles.emptyState}><Ionicons name="library-outline" size={32} color={colors.subtle}/><Text style={styles.emptyTitle}>No matches in your library</Text><Text style={styles.emptyText}>Try a different search or category.</Text></View>:null}
  <View style={{height:28}}/>
 </ScrollView>;
}
const styles=StyleSheet.create({
 content:{paddingHorizontal:19,paddingTop:22,paddingBottom:30,maxWidth:900,width:'100%',alignSelf:'center'},
 header:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:19},
 eyebrow:{color:'#8B8B8B',fontSize:9,fontWeight:'900',letterSpacing:1.5,marginBottom:6},
 heading:{color:colors.text,fontSize:30,fontWeight:'900',letterSpacing:-1},
 headerActions:{flexDirection:'row',gap:8},headerButton:{width:37,height:37,borderRadius:19,backgroundColor:'#242424',alignItems:'center',justifyContent:'center'},
 filters:{flexDirection:'row',gap:8,marginBottom:17},
 searchBox:{minHeight:43,borderRadius:6,backgroundColor:'#242424',flexDirection:'row',alignItems:'center',gap:9,paddingHorizontal:12},
 input:{flex:1,color:colors.text,fontSize:12,paddingVertical:9,outlineStyle:'none'},
 likedCard:{minHeight:80,flexDirection:'row',alignItems:'center',gap:13,backgroundColor:'#1B1B1B',borderRadius:7,marginTop:18,padding:10},
 likedArtwork:{width:58,height:58,borderRadius:4,backgroundColor:'#56468C',alignItems:'center',justifyContent:'center'},
 likedCopy:{flex:1},likedTitle:{color:colors.text,fontSize:14,fontWeight:'900',marginBottom:5},
 likedSubtitle:{color:colors.muted,fontSize:10},likedPlay:{width:34,height:34,borderRadius:17,backgroundColor:colors.green,alignItems:'center',justifyContent:'center'},
 sortRow:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginTop:25,marginBottom:7},
 sortButton:{flexDirection:'row',alignItems:'center',gap:7},sortText:{color:colors.muted,fontSize:11,fontWeight:'700'},
 count:{color:colors.subtle,fontSize:8,fontWeight:'900',letterSpacing:1},
 itemRow:{minHeight:76,flexDirection:'row',alignItems:'center',gap:13,borderBottomWidth:1,borderBottomColor:'#222222',paddingHorizontal:3},
 itemPressed:{opacity:.7},itemCopy:{flex:1},itemTitle:{color:colors.text,fontSize:13,fontWeight:'800',marginBottom:5},
 itemSubtitle:{color:colors.muted,fontSize:10},emptyState:{alignItems:'center',paddingVertical:48},
 emptyTitle:{color:colors.text,fontSize:14,fontWeight:'800',marginTop:12},emptyText:{color:colors.muted,fontSize:10,marginTop:5}
});