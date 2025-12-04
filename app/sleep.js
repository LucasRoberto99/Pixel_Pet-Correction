import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

import { useContext } from "react";
import { PixelContext } from "../context/PixelContext";
export default function SleepScreen() {
  const { sleep, energy, hunger } = useContext(PixelContext);

  const putPetToSleepWithCheck = () => {
    if (energy > 70 || hunger > 95) {
      alert("Votre PixelPet ne peut pas dormir ou est trop plein");
    } else {
      sleep();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Faire dormir votre PixelPet</Text>
      <TouchableOpacity style={styles.button} onPress={putPetToSleepWithCheck}>
        <Text style={styles.buttonText}>Faire dormir</Text>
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
    backgroundColor: "#9C27B0",
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
});
