import { StyleSheet } from "react-native";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export const styles = StyleSheet.create({
  listContainer: {
    flex: 0.78,
    backgroundColor: assets?.primaryColor,
  },
  navigationContainer: {
    flex: 0.22,
    paddingHorizontal: wp(4),
    backgroundColor: assets?.primaryColor,
  },
  nestedContainer: {
    flex: 1,
    justifyContent: "space-between",
  },
  buttonContainer: {
    height: wp(6),
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
