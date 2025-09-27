import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export const styles = StyleSheet.create({
  container: { paddingHorizontal: wp(4) },
  spaceView: {
    marginTop: hp(3),
    justifyContent: "space-between",
    flexDirection: "row",
  },
  styleTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 14,
    color: assets.textDarkColor,
  },
  row: { flexDirection: "row" },
  icon: { borderRadius: wp(9), height: wp(9), width: wp(9) },
  valueView: {
    borderBottomWidth: 2,
    width: wp(23),
    marginHorizontal: wp(3),
    borderColor: assets.darkgray,
    justifyContent: "center",
    alignItems: "center",
  },
  valueTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: 16,
    color: assets.textDarkColor,
  },
  styleTxt1: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 12,
    color: assets.textLighterColor,
    textAlign: "center",
    marginTop: hp(2),
  },
  btn: { marginTop: hp(5) },
});
