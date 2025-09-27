import { useState } from "react";
import { Keyboard } from "react-native";

export const useKeyboardCheck = () => {
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  // Listener for keyboard show event
  Keyboard.addListener("keyboardDidShow", () => {
    setIsKeyboardVisible(true);
  });

  // Listener for keyboard hide event
  Keyboard.addListener("keyboardDidHide", () => {
    setIsKeyboardVisible(false);
  });
  return {
    isKeyboardVisible,
    setIsKeyboardVisible,
  };
};
