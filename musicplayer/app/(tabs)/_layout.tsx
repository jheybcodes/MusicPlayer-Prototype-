import { View, Text } from 'react-native'
import React from 'react'
import Feather from '@react-native-vector-icons/feather'
import { Tabs } from 'expo-router'

function TabIcon({name,color,size}:any){
  return(
    <Feather name={name} size={size} color={color}></Feather>
  )
}

export default function TabLayout(){
  return (
   <Tabs screenOptions={{
    headerShown:false,
    tabBarActiveTintColor:'red',
    tabBarInactiveTintColor:'white',
    headerStyle:{
      backgroundColor:'black'
    },
    tabBarStyle:{
      backgroundColor:'black',
    }
   }}>
    <Tabs.Screen name='index' options={{
        title:"Home",
        tabBarIcon:({size,color,focused})=>(<TabIcon name="home" size={size} color={color}></TabIcon>)
    }}/>
    <Tabs.Screen name='search' options={{
        title:"Search",
        tabBarIcon:({size,focused,color})=>(<TabIcon name="search" size={size} color={color}></TabIcon>)
    }}/>

     <Tabs.Screen name='favourites' options={{
        title:"Favourites",
        tabBarIcon:({size,focused,color})=>(<TabIcon name="heart" size={size} color={color}></TabIcon>)
    }}/>
   </Tabs>
  )
}