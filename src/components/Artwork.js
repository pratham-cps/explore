import React from 'react';
import {View,Text,StyleSheet} from 'react-native';

const accents={
 moon:{shape:'moon',tilt:'-18deg'},
 bloom:{shape:'bloom',tilt:'12deg'},
 sun:{shape:'sun',tilt:'0deg'},
 blue:{shape:'orbit',tilt:'30deg'},
 warm:{shape:'ribbon',tilt:'-24deg'},
 green:{shape:'rings',tilt:'8deg'},
 pink:{shape:'bloom',tilt:'-10deg'},
 silver:{shape:'orbit',tilt:'-18deg'}
};

export default function Artwork({item,size=64,rounded=false,style,showLabel=false}) {
 const palette=item?.palette||['#214A3A','#8BC99C','#E4F0D7'];
 const kind=accents[item?.artwork]||accents.green;
 const isLarge=size>=120;
 return <View accessibilityLabel={(item?.title||item?.name||'Playlist')+' cover artwork'} style={[styles.cover,{width:size,height:size,borderRadius:rounded?size/2:Math.max(5,size*.035),backgroundColor:palette[0]},style]}>
  <View style={[styles.haze,{width:size*.92,height:size*.92,backgroundColor:palette[1],top:-size*.2,right:-size*.25}]}/>
  {kind.shape==='moon'?<><View style={[styles.moon,{width:size*.62,height:size*.62,backgroundColor:palette[2],top:size*.15,left:size*.2}]}/><View style={[styles.moonCut,{width:size*.58,height:size*.58,backgroundColor:palette[0],top:size*.04,left:size*.35}]}/><View style={[styles.line,{width:size*1.4,backgroundColor:palette[1],top:size*.72,left:-size*.15,transform:[{rotate:kind.tilt}]}]}/></>:null}
  {kind.shape==='sun'?<><View style={[styles.sun,{width:size*.57,height:size*.57,backgroundColor:palette[2],top:size*.17,left:size*.2}]}/><View style={[styles.horizon,{backgroundColor:palette[0],height:size*.3,bottom:0}]}/><View style={[styles.horizonLine,{backgroundColor:palette[2],bottom:size*.28}]}/></>:null}
  {kind.shape==='bloom'?<><View style={[styles.petal,{width:size*.26,height:size*.56,backgroundColor:palette[2],transform:[{rotate:'0deg'}]}]}/><View style={[styles.petal,{width:size*.26,height:size*.56,backgroundColor:palette[2],transform:[{rotate:'60deg'}]}]}/><View style={[styles.petal,{width:size*.26,height:size*.56,backgroundColor:palette[2],transform:[{rotate:'120deg'}]}]}/><View style={[styles.flowerCore,{width:size*.2,height:size*.2,backgroundColor:palette[1]}]}/></>:null}
  {kind.shape==='orbit'?<><View style={[styles.orbit,{width:size*.74,height:size*.35,borderColor:palette[2],transform:[{rotate:kind.tilt}]}]}/><View style={[styles.orbit,{width:size*.58,height:size*.58,borderColor:palette[1],transform:[{rotate:'65deg'}]}]}/><View style={[styles.planet,{width:size*.23,height:size*.23,backgroundColor:palette[2]}]}/></>:null}
  {kind.shape==='ribbon'?<><View style={[styles.ribbon,{width:size*.28,height:size*1.15,backgroundColor:palette[2],transform:[{rotate:kind.tilt}]}]}/><View style={[styles.ribbon,{width:size*.1,height:size*1.25,backgroundColor:palette[1],transform:[{rotate:'34deg'},{translateX:size*.2}]}]}/></>:null}
  {kind.shape==='rings'?<><View style={[styles.ring,{width:size*.76,height:size*.76,borderColor:palette[2]}]}/><View style={[styles.ring,{width:size*.52,height:size*.52,borderColor:palette[1]}]}/><View style={[styles.ringCore,{width:size*.18,height:size*.18,backgroundColor:palette[2]}]}/></>:null}
  <Text style={[styles.motif,{fontSize:size*(isLarge?0.22:0.32)}]}>{item?.motif||'✳'}</Text>
  {showLabel&&isLarge?<View style={styles.label}><Text numberOfLines={1} style={styles.labelArtist}>{item?.artist||'SPOTIFY EDITORIAL'}</Text><Text numberOfLines={1} style={styles.labelTitle}>{item?.title||item?.name||'AFTER HOURS'}</Text></View>:null}
  <View pointerEvents="none" style={styles.grain}/>
 </View>;
}
const styles=StyleSheet.create({
 cover:{overflow:'hidden',alignItems:'center',justifyContent:'center'},
 haze:{position:'absolute',borderRadius:999,opacity:.45},
 moon:{position:'absolute',borderRadius:999,opacity:.95},moonCut:{position:'absolute',borderRadius:999},
 line:{position:'absolute',height:2,opacity:.75},sun:{position:'absolute',borderRadius:999,opacity:.95},
 horizon:{position:'absolute',left:0,right:0,opacity:.7},horizonLine:{position:'absolute',left:'10%',right:'10%',height:2,opacity:.85},
 petal:{position:'absolute',borderRadius:999,opacity:.9},flowerCore:{borderRadius:999},
 orbit:{position:'absolute',borderWidth:1.5,borderRadius:999,opacity:.9},planet:{borderRadius:999},
 ribbon:{position:'absolute',opacity:.8},ring:{position:'absolute',borderWidth:1.5,borderRadius:999},
 ringCore:{borderRadius:999},motif:{color:'#FFFFFF',fontWeight:'900',textShadowColor:'#00000066',textShadowRadius:12,opacity:.84},
 label:{position:'absolute',left:'8%',right:'8%',bottom:'7%'},
 labelArtist:{color:'#FFFFFFD0',fontSize:7,fontWeight:'800',letterSpacing:2},
 labelTitle:{color:'#FFFFFF',fontSize:11,fontWeight:'900',letterSpacing:.5,marginTop:2},
 grain:{position:'absolute',top:0,bottom:0,left:0,right:0,borderWidth:1,borderColor:'#FFFFFF0D',backgroundColor:'#FFFFFF05'}
});