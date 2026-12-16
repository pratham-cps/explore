import React from 'react';
import {View,Text,Pressable,StyleSheet} from 'react-native';
import {FontAwesome,Ionicons} from '@expo/vector-icons';
import {colors} from '../theme';
const primary=[{key:'Home',icon:'home'},{key:'Search',icon:'search'},{key:'Library',icon:'library'}];
export default function Sidebar({activeTab,onSelect}) {
 return <View style={styles.sidebar}>
  <View style={styles.brand}><FontAwesome name="spotify" size={30} color={colors.text}/><Text style={styles.brandText}>Spotify</Text></View>
  <View style={styles.navGroup}>{primary.map((item)=>{const active=activeTab===item.key;return <Pressable key={item.key} onPress={()=>onSelect(item.key)} style={[styles.navItem,active&&styles.navActive]}><Ionicons name={item.icon} size={21} color={active?colors.text:colors.muted}/><Text style={[styles.navText,active&&styles.navTextActive]}>{item.key}</Text></Pressable>;})}</View>
  <View style={styles.divider}/>
  <View style={styles.libraryTitle}><Text style={styles.libraryLabel}>YOUR COLLECTION</Text><Pressable accessibilityRole="button" accessibilityLabel="Create playlist" style={styles.add}><Ionicons name="add" size={18} color={colors.muted}/></Pressable></View>
  {['Liked Songs','Daily Mix 01','Late Night Drive','Focus Mode','Fresh Finds'].map((name,index)=><Pressable key={name} onPress={()=>onSelect('Library')} style={styles.playlistItem}><View style={[styles.playlistIcon,index===0&&styles.likedIcon]}><Ionicons name={index===0?'heart':'musical-notes'} size={13} color={colors.text}/></View><Text numberOfLines={1} style={styles.playlistText}>{name}</Text></Pressable>)}
  <View style={styles.sidebarFoot}><Ionicons name="headset-outline" size={16} color={colors.subtle}/><Text style={styles.sidebarFootText}>Made for your listening hours</Text></View>
 </View>;
}
const styles=StyleSheet.create({
 sidebar:{width:235,flexShrink:0,backgroundColor:'#000000',paddingHorizontal:17,paddingTop:25,paddingBottom:18,borderRightWidth:1,borderRightColor:'#242424'},
 brand:{flexDirection:'row',alignItems:'center',gap:9,marginBottom:30,paddingHorizontal:8},
 brandText:{color:colors.text,fontSize:23,fontWeight:'900',letterSpacing:-1.1},navGroup:{gap:7},
 navItem:{height:48,flexDirection:'row',alignItems:'center',gap:16,paddingHorizontal:11,borderRadius:6},
 navActive:{backgroundColor:'#242424'},navText:{color:colors.muted,fontSize:13,fontWeight:'700'},navTextActive:{color:colors.text},
 divider:{height:1,backgroundColor:'#242424',marginVertical:24},
 libraryTitle:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',paddingHorizontal:8,marginBottom:13},
 libraryLabel:{color:colors.subtle,fontSize:9,fontWeight:'900',letterSpacing:1.2},
 add:{width:28,height:28,borderRadius:14,backgroundColor:'#1A1A1A',alignItems:'center',justifyContent:'center'},
 playlistItem:{flexDirection:'row',alignItems:'center',gap:10,paddingHorizontal:7,height:43},
 playlistIcon:{width:27,height:27,borderRadius:5,backgroundColor:'#2D3D34',alignItems:'center',justifyContent:'center'},
 likedIcon:{backgroundColor:'#4C3A85'},playlistText:{color:colors.muted,fontSize:11,fontWeight:'600',flex:1},
 sidebarFoot:{marginTop:'auto',flexDirection:'row',alignItems:'center',gap:9,paddingHorizontal:8,paddingTop:14,borderTopWidth:1,borderTopColor:'#222222'},
 sidebarFootText:{color:colors.subtle,fontSize:9}
});