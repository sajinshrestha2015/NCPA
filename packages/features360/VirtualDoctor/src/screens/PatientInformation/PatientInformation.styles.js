import { StyleSheet } from "react-native";

import * as assets from "@metlife-one/assets";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

export const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: assets.textLightColor,
  },
  container: {
    flex: 1,
    marginBottom: wp(6),
  },
  contentContainer: {
    flexGrow: 1,
    paddingTop: 20,
    paddingHorizontal: 16,
  },
  marginTop15: {
    marginTop: 15,
  },
});
