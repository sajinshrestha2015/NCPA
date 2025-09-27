import { StyleSheet } from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export const style = StyleSheet.create({
  containerStyle: {
    flexDirection: "row",
    // alignItems: "center",
  },
  iconStyle: {
    height: 17,
    width: 17,
    borderRadius: 5,
    marginRight: 5,
    marginTop: hp(0.6),
  },
  textStyle: {
    fontSize: 19,
    lineHeight: 24,
    flex: 1,
    color: assets.textDarkColor,
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
  },
});
