import { StyleSheet } from "react-native";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export const styles = StyleSheet.create({
  containerStyle: {
    flexDirection: "row",
    backgroundColor: assets?.neutralColor,
    borderRadius: 6,
    padding: wp(4),
  },
  iconContainer: {
    flex: 0.1,
    alignItems: "center",
  },
  textContainer: { flex: 0.9, marginLeft: wp(2) },
});
