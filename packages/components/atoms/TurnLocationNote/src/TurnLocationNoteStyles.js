import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  cuurentLocView: {
    paddingVertical: hp(2.5),
    paddingHorizontal: wp(4),
    borderBottomWidth: 1,
    borderColor: "#00000029",
    justifyContent: "center",
  },
  locViewTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    color: assets.neutralDarkerColor,
    fontSize: assets.fontSizes.h4,
  },
  locViewRow: { flexDirection: "row", marginTop: hp(1) },
  styleIcon: {
    marginTop: hp(0.5),

    height: wp(4.5),
    width: wp(4.5),
    tintColor: assets.activePrimaryDarkColor,
  },
  locView: {
    marginLeft: wp(2),
    width: wp(78),
  },
  locViewTxt1: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    color: assets.textLighterColor,
    fontSize: assets.fontSizes.labels,
  },
  locViewTxt2: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    color: assets.activePrimaryDarkColor,
    fontSize: assets.fontSizes.secondary,
  },
});
