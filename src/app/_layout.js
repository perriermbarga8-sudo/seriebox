import { Stack } from "expo-router";
import { MaListeProvider } from "../context/MaListeContext";

export default function RootLayout() {
  return (
    <MaListeProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: "Séries" }} />
      </Stack>
    </MaListeProvider>
  );
}