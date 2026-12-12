import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text } from "react-native";

const API = "https://api.tvmaze.com/shows";

export default function Index() {
  const [series, setSeries] = useState(null);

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

  return (
    <FlatList
      data={series}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <Text>{item.name}</Text>}
    />
  );
}
