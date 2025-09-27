import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  safearea: { flex: 1, paddingBottom: wp(4) },
  container: { flex: 1 },
  container1: { marginTop: hp(1), paddingHorizontal: wp(4) },
  titleTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
  },
  wrap: { marginTop: hp(2) },
  btnWrap: {
    justifyContent: "flex-end",
    flex: 1,
    marginHorizontal: wp(4),
  },
});
