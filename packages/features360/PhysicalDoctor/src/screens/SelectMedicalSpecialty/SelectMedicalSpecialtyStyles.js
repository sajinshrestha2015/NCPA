import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  safearea: { flex: 1 },
  container: { flex: 1, backgroundColor: assets.textLightColor },
  styleList: { paddingHorizontal: wp(4) },
  BottomView: {
    justifyContent: "flex-end",
  },
  BottomViewBox: {
    backgroundColor: assets.textLightColor,
    // paddingBottom: hp(2),
    // paddingTop: hp(2.5),
  },
  BottomMargins: {
    paddingVertical: wp(4),
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: assets.neutralDarkColor,
    paddingBottom: hp(1.5),
    marginBottom: hp(2),
  },
  BottomView1: { width: wp(45) },
  BottomView2: { width: wp(38), alignItems: "flex-end" },
  BottomTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.secondary,
  },
  BottomTxt1: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.h4,
  },
  btnWrap: {
    paddingHorizontal: wp(4),
    backgroundColor: assets.textLightColor,
    paddingTop: hp(1),
  },
});
