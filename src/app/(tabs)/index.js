import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, Text, TextInput, View } from "react-native";
import SerieCard from "../../components/SerieCard";

const API = "https://api.tvmaze.com/shows";

export default function Index() {
  const [series, setSeries] = useState(null);
  const [recherche, setRecherche] = useState("");

  useEffect(() => {
    async function charger() {
      const reponse = await fetch(API);
      const data = await reponse.json();
      setSeries(data);
    }
    charger();
  }, []);

  if (series === null) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  const visibles = series.filter((s) =>
    s.name.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <View style={{ flex: 1 }}>
      <TextInput
        style={{ borderWidth: 1, borderRadius: 10, padding: 10, margin: 12 }}
        placeholder="Rechercher une série"
        value={recherche}
        onChangeText={setRecherche}
      />
      <FlatList
        data={visibles}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Pressable onPress={() => router.push(`/serie/${item.id}`)}>
            <SerieCard serie={item} />
          </Pressable>
        )}
        contentContainerStyle={{ gap: 10, padding: 12 }}
        ListEmptyComponent={<Text>Aucune série trouvée</Text>}
      />
    </View>
  );
}
