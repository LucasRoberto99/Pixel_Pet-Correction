import { View, Text, StyleSheet } from "react-native";

import { useContext } from "react";
import { PixelContext } from "../context/PixelContext";

export default function Home() {
  const { energy, happiness, hunger } = useContext(PixelContext);

  const getPetStatus = () => {
    if (energy < 30 || hunger > 70) {
      return "Votre PixelPet n'est pas au top ..";
    } else {
      return "Votre PixelPet se sent bien !";
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PixelPet</Text>
      <Text>énergie : {energy}</Text>
      <Text>bonheur : {happiness}</Text>
      <Text>faim : {hunger}</Text>
      <Text style={styles.status}>{getPetStatus()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  status: {
    fontSize: 16,
    marginTop: 20,
    fontWeight: "bold",
  },
});
