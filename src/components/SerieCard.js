import { Image, StyleSheet, Text, View } from "react-native";

export default function SerieCard({ serie }) {
  return (
    <View style={styles.card}>
      {serie.image ? (
        <Image source={{ uri: serie.image.medium }} style={styles.image} />
      ) : (
        <View style={styles.placeholder} />
      )}

      <View style={styles.infos}>
        <Text style={styles.name}>{serie.name}</Text>
        <Text style={styles.meta}>
          Note({serie.rating.average ? serie.rating.average : "N/A"}) · {serie.genres.join(", ")}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#ffffff",
    padding: 12,
    borderRadius: 14,
  },
  image: {
    width: 60,
    height: 84,
    borderRadius: 8,
  },
  placeholder: {
    width: 60,
    height: 84,
    borderRadius: 8,
    backgroundColor: "#ECE8DE",
  },
  infos: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  meta: {
    color: "#666666",
    marginTop: 4,
  },
});