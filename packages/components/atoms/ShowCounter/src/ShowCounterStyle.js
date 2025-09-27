import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  spaceView: {
    marginTop: hp(3),
    justifyContent: "space-between",
    flexDirection: "row",
  },
  styleTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 16,
    color: assets.textDarkColor,
  },
  row: { flexDirection: "row" },
  icon: { borderRadius: wp(8), height: wp(8), width: wp(8) },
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
});
