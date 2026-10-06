import { View, Text, TextInput } from 'react-native'
import React from 'react'
import Feather from '@react-native-vector-icons/feather'
import { SafeAreaView } from 'react-native-safe-area-context'

const search = () => {
      return (
      <SafeAreaView>
        <View className='flex-row  '>
        <Feather name='search' size={30}></Feather>
        <TextInput className='flex-1 border mr-2 rounded-2xl' placeholder='Enter Your Song...'></TextInput>
      </View>
    </SafeAreaView>
  )
}

export default search