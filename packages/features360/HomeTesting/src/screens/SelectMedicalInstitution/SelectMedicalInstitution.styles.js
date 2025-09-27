import { StyleSheet } from "react-native";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: assets.white,
  },
  mainContainer: {
    flex: 1,
  },
  btn: {
    width: 150,
    padding: 15,
  },
  btnWrap: {
    paddingHorizontal: wp(4),
    paddingTop: wp(4),
  },
});
