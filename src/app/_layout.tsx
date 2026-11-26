import React, {useEffect} from 'react';
import {Stack} from 'expo-router';
import {StatusBar} from 'expo-status-bar';
import {initDB} from '../database/database';
export default function RootLayout(){
  useEffect(()=>{initDB().catch(error=>console.error('Erro ao inicializar SQLite:',error));},[]);
  return <><StatusBar style="auto"/><Stack screenOptions={{headerShown:false,animation:'slide_from_right'}}><Stack.Screen name="index"/><Stack.Screen name="compras"/><Stack.Screen name="cadastrar"/><Stack.Screen name="produto/[id]"/></Stack></>;
}
