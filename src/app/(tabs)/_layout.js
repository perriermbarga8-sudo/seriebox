import { Tabs } from "expo-router";
import { useMaListe } from "../../context/MaListeContext";

export default function TabsLayout() {
  const { maListe } = useMaListe();

  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "Séries" }} />
      <Tabs.Screen
        name="ma-liste"
        options={{
          title: "Ma liste",
          tabBarBadge: maListe.length > 0 ? maListe.length : undefined,
        }}
      />
    </Tabs>
  );
}