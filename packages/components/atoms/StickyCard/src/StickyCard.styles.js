import { StyleSheet } from "react-native";
import * as assets from "@metlife-one/assets";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
export const styles = StyleSheet.create({
  BottomMargins: {
    paddingVertical: wp(4),
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: assets.neutralDarkColor,
    paddingBottom: hp(1.5),
    marginBottom: hp(2),
  },
  BottomView1: { flex: 0.6 },
  BottomView2: { flex: 0.4, alignItems: "flex-end" },
  BottomTxt: {
    fontFamily: assets.fontFamily.NotoSans.SemiBold,
    fontSize: assets.fontSizes.body,
    color: assets.textDarkColor,
  },
  BottomTxt1: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
  },
  lineThroughText: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
    textDecorationLine: "line-through",
  },
});
