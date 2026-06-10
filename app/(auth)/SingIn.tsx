import { View, Text } from 'react-native'
import { Link } from 'expo-router'
import React from 'react'

const SingIn = () => {
  return (
    <View>
      <Text>SingIn</Text>
      <Link  href = "/(auth)/SingUp">create an account</Link>
    </View>
  )
}

export default SingIn