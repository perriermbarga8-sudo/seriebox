import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { useMaListe } from "../../context/MaListeContext";

export default function FicheSerie() {
  const { id } = useLocalSearchParams();
  const [serie, setSerie] = useState(null);
  const { ajouter, retirer, estDansLaListe } = useMaListe();

  useEffect(() => {
    async function charger() {
      const reponse = await fetch(`https://api.tvmaze.com/shows/${id}`);
      const data = await reponse.json();
      setSerie(data);
    }
    charger();
  }, [id]);

  if (serie === null) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  const resumePropre = serie.summary
    ? serie.summary.replace(/<[^>]*>/g, "")
    : "Pas de résumé disponible.";

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Stack.Screen options={{ title: serie.name }} />

      {serie.image && (
        <Image
          source={{ uri: serie.image.original ? serie.image.original : serie.image.medium }}
          style={styles.image}
        />
      )}

      <Text style={styles.titre}>{serie.name}</Text>

      <Pressable
        style={styles.bouton}
        onPress={() =>
          estDansLaListe(serie.id) ? retirer(serie.id) : ajouter(serie)
        }
      >
        <Text style={styles.boutonTexte}>
          {estDansLaListe(serie.id) ? "✓ Dans ma liste" : "+ À regarder"}
        </Text>
      </Pressable>

      <Text style={styles.info}>
        Note : {serie.rating && serie.rating.average ? serie.rating.average : "N/A"}
      </Text>

      <Text style={styles.info}>
        Genres : {serie.genres && serie.genres.length > 0 ? serie.genres.join(", ") : "Aucun"}
      </Text>

      <Text style={styles.resume}>{resumePropre}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    padding: 20,
    gap: 12,
    backgroundColor: "#f4f4ea",
  },
  image: {
    width: "100%",
    height: 320,
    borderRadius: 12,
  },
  titre: {
    fontSize: 26,
    fontWeight: "bold",
  },
  bouton: {
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 24,
    alignItems: "center",
  },
  boutonTexte: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  info: {
    fontSize: 16,
    color: "#444444",
  },
  resume: {
    fontSize: 15,
    lineHeight: 22,
  },
});