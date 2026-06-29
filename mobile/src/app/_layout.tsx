import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="auth" />
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="profile-age" />
      <Stack.Screen name="profile-gender" />
      <Stack.Screen name="profile-skin" />
      <Stack.Screen name="profile-goals" />
      <Stack.Screen name="upload" />
      <Stack.Screen name="analyzing" />
      <Stack.Screen name="result" />
      <Stack.Screen name="history" />
    </Stack>
  );
}