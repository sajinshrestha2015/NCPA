import { StyleSheet } from "react-native";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

export const style = StyleSheet.create({
  container: {
    paddingHorizontal: wp(4),
    paddingVertical: wp(5.3),
  },
  marginTop25: {
    marginTop: wp(6.6),
  },
  marginTop15: {
    marginTop: wp(4),
  },
});
