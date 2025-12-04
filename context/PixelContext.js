import { createContext, useState } from "react";

export const PixelContext = createContext();

export const PixelContextProvider = ({ children }) => {
  // je suis dans un composant je peux donc créer mes states
  const [hunger, setHunger] = useState(50);
  const [energy, setEnergy] = useState(50);
  const [happiness, setHappiness] = useState(50);

  const feed = () => {
    setHunger(hunger - 20);
    setEnergy(energy - 5);
  };

  const play = () => {
    setHappiness(happiness + 15);
    setEnergy(energy - 10);
  };

  const sleep = () => {
    setEnergy(energy + 30);
    setHunger(hunger + 5);
  };

  return (
    <PixelContext.Provider
      value={{ hunger, energy, happiness, feed, play, sleep }}
    >
      {children}
    </PixelContext.Provider>
  );
};
