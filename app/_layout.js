import { Tabs } from "expo-router";
import { PixelContextProvider } from "../context/PixelContext";

export default function RootLayout() {
  return (
    <PixelContextProvider>
      <Tabs>
        <Tabs.Screen name="index" options={{ title: "Accueil" }} />
        <Tabs.Screen name="food" options={{ title: "Nourrir" }} />
        <Tabs.Screen name="play" options={{ title: "Jouer" }} />
        <Tabs.Screen name="sleep" options={{ title: "Dormir" }} />
      </Tabs>
    </PixelContextProvider>
  );
}
