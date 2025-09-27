import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  main: { alignItems: "center", paddingHorizontal: wp(4) },
  icon: { height: wp(24), width: wp(24) },
  styleTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    color: assets.textDarkColor,
    marginTop: hp(2),
  },
  styleTxt1: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 14,
    color: assets.textDarkColor,
    marginTop: hp(1),
    textAlign: "center",
  },
  styleBtn: {
    marginHorizontal: wp(4),
    width: wp(41),
    marginTop: hp(3),
  },
});
