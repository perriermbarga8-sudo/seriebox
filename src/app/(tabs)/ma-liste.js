import { router } from "expo-router";
import { FlatList, Pressable, Text, View } from "react-native";
import SerieCard from "../../components/SerieCard";
import { useMaListe } from "../../context/MaListeContext";

export default function MaListe() {
  const { maListe, retirer } = useMaListe();

  return (
    <View style={{ flex: 1 }}>
      <Text style={{ fontSize: 18, fontWeight: "bold", margin: 12 }}>
        {maListe.length} série(s) à regarder
      </Text>
      <FlatList
        data={maListe}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View>
            <Pressable onPress={() => router.push(`/serie/${item.id}`)}>
              <SerieCard serie={item} />
            </Pressable>
            <Pressable onPress={() => retirer(item.id)}>
              <Text style={{ color: "red", marginTop: 6 }}>✕ Retirer</Text>
            </Pressable>
          </View>
        )}
        contentContainerStyle={{ gap: 14, padding: 12 }}
        ListEmptyComponent={<Text>Ta liste est vide. Ajoute des séries depuis leur fiche.</Text>}
      />
    </View>
  );
}