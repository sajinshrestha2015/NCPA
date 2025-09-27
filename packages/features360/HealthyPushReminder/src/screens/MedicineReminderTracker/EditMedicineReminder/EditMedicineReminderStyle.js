import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  switchLabel: {
    padding: 0,
    fontFamily: assets.fontFamily.NotoSans.Regular,
    color: assets.textDarkColor,
    fontWeight: "normal",
  },
  labelView: { flex: 1, marginRight: wp(3) },
  main: { flex: 1, backgroundColor: assets.neutralColor },
  switchStyle1: {
    justifyContent: "space-between",
    paddingHorizontal: wp(4),
    backgroundColor: assets.textLightColor,
    borderBottomWidth: 0,
    // borderColor: assets.gray,
    paddingVertical: hp(2),
  },
});
