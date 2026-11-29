import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import "../../global.css";

export default function RootLayout() {
  return (
    <SafeAreaView className="flex-1 bg-green-100">
      <Stack>
        <Stack.Screen name="index" options={{ title: "Home" }} />
      </Stack>
    </SafeAreaView>
  );
}
