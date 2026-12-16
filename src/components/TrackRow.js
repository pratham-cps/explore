import React from 'react';
import {View,Text,Pressable,StyleSheet} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import Artwork from './Artwork';
import {colors} from '../theme';
export default function TrackRow({track,onPress,onToggleLike,isLiked=false,index,active=false,compact=false}) {
 return <Pressable accessibilityRole="button" onPress={onPress} style={({pressed})=>[styles.row,compact&&styles.compact,active&&styles.activeRow,pressed&&styles.pressed]}>
  {typeof index==='number'?<Text style={[styles.index,active&&styles.activeText]}>{String(index+1).padStart(2,'0')}</Text>:null}
  <Artwork item={track} size={compact?43:52}/>
  <View style={styles.copy}><Text numberOfLines={1} style={[styles.title,active&&styles.activeText]}>{track.title}</Text><Text numberOfLines={1} style={styles.subtitle}>{track.artist}<Text style={styles.dot}> · </Text>{track.album}</Text></View>
  {onToggleLike?<Pressable accessibilityRole="button" accessibilityLabel={isLiked?'Remove from liked songs':'Add to liked songs'} onPress={onToggleLike} hitSlop={8} style={styles.like}><Ionicons name={isLiked?'heart':'heart-outline'} size={18} color={isLiked?colors.green:colors.subtle}/></Pressable>:null}
  <Text style={styles.duration}>{track.duration}</Text><Pressable accessibilityRole="button" accessibilityLabel="More track options" hitSlop={8} style={styles.more}><Ionicons name="ellipsis-horizontal" size={19} color={colors.subtle}/></Pressable>
 </Pressable>;
}
const styles=StyleSheet.create({
 row:{minHeight:68,flexDirection:'row',alignItems:'center',gap:12,borderRadius:6,paddingHorizontal:8,paddingVertical:7},
 compact:{minHeight:59},activeRow:{backgroundColor:'#1D1D1D'},pressed:{backgroundColor:'#242424'},
 index:{color:colors.subtle,width:22,fontSize:11,fontVariant:['tabular-nums'],textAlign:'center'},
 activeText:{color:colors.green},copy:{flex:1,minWidth:0},title:{color:colors.text,fontSize:13,fontWeight:'700',marginBottom:4},
 subtitle:{color:colors.muted,fontSize:10},dot:{color:colors.subtle},like:{width:28,alignItems:'center'},
 duration:{color:colors.muted,fontSize:10,fontVariant:['tabular-nums'],width:34,textAlign:'right'},
 more:{width:24,alignItems:'center'}
});