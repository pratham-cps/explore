import React from 'react';
import {Pressable,Text,StyleSheet} from 'react-native';
import {colors} from '../theme';
export default function Chip({label,active,onPress,compact=false}) {
  return <Pressable accessibilityRole="button" accessibilityState={{selected:!!active}} onPress={onPress} style={({pressed})=>[styles.chip,compact&&styles.compact,active&&styles.active,pressed&&styles.pressed]}><Text style={[styles.label,compact&&styles.compactLabel,active&&styles.activeLabel]}>{label}</Text></Pressable>;
}
const styles=StyleSheet.create({
  chip:{paddingHorizontal:16,paddingVertical:10,borderRadius:99,backgroundColor:'#242424',borderWidth:1,borderColor:'#343434'},
  compact:{paddingHorizontal:12,paddingVertical:7},active:{backgroundColor:'#FFFFFF',borderColor:'#FFFFFF'},pressed:{opacity:.78},
  label:{color:'#FFFFFF',fontSize:12,fontWeight:'700'},compactLabel:{fontSize:11},activeLabel:{color:'#101010'}
});