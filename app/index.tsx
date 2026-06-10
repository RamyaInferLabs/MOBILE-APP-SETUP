import { Link } from "expo-router";
import { View, Text } from "react-native";
import SingIn from "./(auth)/SingIn";
export default function Index() {
  return (
    <View className="flex-1 bg-red-500 items-center justify-center">
      <Text className="text-white text-2xl">
        Test
      </Text>
      <Link href = "/onboarding" className="mt-4 rounded bg-primary text-white p-4">go to onboarding</Link>
      <Link href = "/(auth)/SingIn">Log In</Link>
            <Link href = "/(auth)/SingUp">Sign Up</Link>


        <Link href = "/subscriptions/spotify">Spotify Subscription</Link>
        <Link href = {{
          pathname :"/subscriptions/[id]",
          params :{ id : "claude"}
          }} 
          >
            claude max subscription
          </Link>
    </View>
  );
}