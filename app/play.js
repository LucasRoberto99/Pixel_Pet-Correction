import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

import { useContext } from "react";
import { PixelContext } from "../context/PixelContext";

export default function PlayScreen() {
  const { play, energy, happiness } = useContext(PixelContext);

  const playGame = () => {
    if (energy < 10 || happiness > 85) {
      alert("Votre PixelPet ne peut pas jouer");
    } else {
      play();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Jouer avec votre PixelPet</Text>
      <TouchableOpacity style={styles.button} onPress={playGame}>
        <Text style={styles.buttonText}>Lancer la balle</Text>
      </TouchableOpacity>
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
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#2196F3",
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
});
