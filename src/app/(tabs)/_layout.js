import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "Séries" }} />
      <Tabs.Screen name="ma-liste" options={{ title: "Ma liste" }} />
    </Tabs>
  );
}