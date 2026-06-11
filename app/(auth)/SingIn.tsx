import { View, Text,Pressable } from 'react-native'
import { Link, router } from 'expo-router'
import React from 'react'

const SingIn = () => {
  return (
    <View>
      <Text>SingIn</Text>
      <Link  href = "/(auth)/SingUp">create an account</Link>
        <Pressable  className ="mt-4 bg-white rounded "onPress={() => router.push("/")}>
        <Text>Go Home</Text>
      </Pressable>
    </View>
  )
}

export default SingIn