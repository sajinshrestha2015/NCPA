import { StyleSheet } from "react-native";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

export const styles = StyleSheet.create({
  buttonContainer: {
    marginTop: wp(8),
    justifyContent: "space-around",
  },
  buttonStyle: {
    minWidth: wp(43),
  },
});
