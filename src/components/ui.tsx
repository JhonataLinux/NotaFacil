import React from 'react';
import {Text,TouchableOpacity,StyleSheet,View} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
export const COLORS={purple:'#5126B5',purpleLight:'#F1ECFC',ink:'#242038',muted:'#77748A',bg:'#F7F7FB',white:'#FFFFFF',line:'#E9E6F0',green:'#208D58',red:'#CB4C50'};
export function PrimaryButton({title,onPress,disabled=false,icon}:{title:string;onPress:()=>void;disabled?:boolean;icon?:keyof typeof Ionicons.glyphMap}) {
  return <TouchableOpacity accessibilityRole="button" disabled={disabled} onPress={onPress} style={[styles.button,disabled&&{opacity:0.5}]}>{icon&&<Ionicons name={icon} size={19} color="#fff"/>}<Text style={styles.buttonText}>{title}</Text></TouchableOpacity>;
}
export function EmptyState({title,description}:{title:string;description:string}) {
  return <View style={styles.empty}><Ionicons name="receipt-outline" size={50} color={COLORS.purple}/><Text style={styles.emptyTitle}>{title}</Text><Text style={styles.emptyDesc}>{description}</Text></View>;
}
const styles=StyleSheet.create({button:{backgroundColor:COLORS.purple,borderRadius:16,padding:17,minHeight:56,alignItems:'center',justifyContent:'center',flexDirection:'row',gap:9},buttonText:{color:'#fff',fontSize:16,fontWeight:'700'},empty:{alignItems:'center',padding:35,backgroundColor:'#fff',borderRadius:18,marginTop:8},emptyTitle:{fontSize:17,fontWeight:'700',color:COLORS.ink,marginTop:12},emptyDesc:{textAlign:'center',color:COLORS.muted,marginTop:7,lineHeight:21}});
