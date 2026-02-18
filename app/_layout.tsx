import { Stack } from "expo-router";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SafeAreaProvider } from "react-native-safe-area-context";
import "@/global.css";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="onboarding-2" />
          <Stack.Screen name="onboarding-3" />
          <Stack.Screen name="dashboard" />
        </Stack>
      </SafeAreaProvider>
    </ThemeProvider>
  );
}