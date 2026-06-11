import { Link } from "expo-router";
import { View, Text } from "react-native";

import '../../global.css'
import {SafeAreaView } from "react-native-safe-area-context";




export default function Index() {
  return (
    <SafeAreaView className = 'flex-1 bg-background p-5' >
      <Text className="text-white text-2xl">
        welcome to nativewind
      </Text>
      <Link href = "/onboarding" className="mt-4 rounded bg-primary text-white p-4">go to onboarding</Link>
      <Link href = "/(auth)/SingIn">Log In</Link>
            <Link href = "/(auth)/SingUp">Sign Up</Link>


        <Link href = "/subscriptions/spotify">Spotify Subscription</Link>
        {/* dynamic routing */}
        <Link href = {{
          pathname :"/subscriptions/[id]",
          params :{ id : "claude"}
          }} 
          >
            claude max subscription
          </Link>
    </SafeAreaView>
  );
}