import React from 'react';
import {View,Text,StyleSheet,Pressable} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {colors} from '../theme';
export default function SectionHeader({title,action='Show all',onAction,subtitle}) {
 return <View style={styles.wrap}><View style={styles.copy}><Text style={styles.title}>{title}</Text>{subtitle?<Text style={styles.subtitle}>{subtitle}</Text>:null}</View>{action?<Pressable accessibilityRole="button" onPress={onAction} style={styles.action}><Text style={styles.actionText}>{action}</Text><Ionicons name="chevron-forward" size={14} color={colors.muted}/></Pressable>:null}</View>;
}
const styles=StyleSheet.create({
 wrap:{flexDirection:'row',alignItems:'flex-end',justifyContent:'space-between',marginBottom:15,marginTop:31,gap:12},
 copy:{flex:1},title:{color:colors.text,fontSize:21,fontWeight:'900',letterSpacing:-.5},
 subtitle:{color:colors.muted,fontSize:11,marginTop:5},action:{flexDirection:'row',alignItems:'center',gap:2,paddingBottom:3},
 actionText:{color:colors.muted,fontSize:11,fontWeight:'800'}
});