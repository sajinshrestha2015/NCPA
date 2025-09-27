import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  container: { marginTop: hp(4) },
  labelTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.labels,
    color: assets.textColor,
    marginLeft: wp(3),
  },
  valueView: {
    borderBottomWidth: 2,
    borderColor: assets.activePrimaryDarkColor,
    paddingHorizontal: wp(3),
    paddingVertical: hp(1),
    flexDirection: "row",
    justifyContent: "space-between",
  },
  valueView1: { width: wp(70) },
  valueTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    color: assets.textColor,
  },
  styleIcon: {
    marginTop: hp(-1),
    height: wp(5),
    width: wp(5),
    tintColor: assets.activePrimaryDarkColor,
  },
});
