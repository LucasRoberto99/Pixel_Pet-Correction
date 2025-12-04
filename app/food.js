import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

import { useContext } from "react";
import { PixelContext } from "../context/PixelContext";

export default function FoodScreen() {
  const { feed, hunger, energy } = useContext(PixelContext);

  const feedPetWithCheck = () => {
    if (hunger < 20 || energy < 5) {
      alert("Votre PixelPet ne peut pas être nourri");
    } else {
      feed();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nourrir votre PixelPet</Text>
      <TouchableOpacity style={styles.button} onPress={feedPetWithCheck}>
        <Text style={styles.buttonText}>Donner à manger</Text>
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
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
});
