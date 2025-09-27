import { Linking, Platform } from "react-native";

export const openDialScreen = (mNuber) => {
  let number = "";
  if (Platform.OS === "ios") {
    number = `telprompt:${mNuber}`;
  } else {
    number = `tel:${mNuber}`;
  }
  Linking.openURL(number);
};
