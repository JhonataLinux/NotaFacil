import React from 'react';
import {View,Text,StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {router} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {PrimaryButton} from '../components/ui';
export default function Welcome(){return <SafeAreaView style={s.page}><View style={s.center}><View style={s.icon}><Ionicons name="receipt-outline" size={64} color="#fff"/></View><Text style={s.title}>NotaFácil</Text><Text style={s.sub}>Seus comprovantes e garantias{'\n'}em um só lugar.</Text></View><View style={s.bottom}><PrimaryButton title="Começar" icon="arrow-forward" onPress={()=>router.push('/compras')}/><Text style={s.version}>Versão 1.0 • Projeto acadêmico</Text></View></SafeAreaView>}
const s=StyleSheet.create({page:{flex:1,backgroundColor:'#5126B5',paddingHorizontal:26},center:{flex:1,alignItems:'center',justifyContent:'center'},icon:{backgroundColor:'#6944C7',borderRadius:30,width:118,height:118,alignItems:'center',justifyContent:'center',marginBottom:25},title:{fontSize:43,fontWeight:'800',color:'#fff'},sub:{fontSize:17,color:'#E9DFFF',textAlign:'center',lineHeight:26,marginTop:12},bottom:{paddingBottom:30},version:{color:'#D8C9F9',textAlign:'center',marginTop:18,fontSize:12}});
