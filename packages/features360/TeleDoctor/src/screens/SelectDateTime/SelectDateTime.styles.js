import { StyleSheet } from "react-native";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: assets.white,
  },
  contentContainer: {
    flex: 1,
    // marginVertical: wp(6),
    marginTop: wp(6),
  },
});
