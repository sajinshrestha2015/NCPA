import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  titleText: {
    fontSize: 16,
    fontFamily: assets.fontFamily.NotoSans.SemiBold,
    color: assets.darkestgray,
    lineHeight: 23,
  },
  valueText: {
    fontSize: 19,
    color: assets.darkestgray,
  },
  paddingTop: {
    paddingTop: wp(5),
  },
  hypertext: {
    color: assets.activePrimaryDarkColor,
    fontSize: assets.fontSizes.h4,
    fontFamily: assets.fontFamily.NotoSans.Bold,
  },
  normalText: {
    color: assets.textDarkColor,
    fontSize: assets.fontSizes.h4,
    fontFamily: assets.fontFamily.NotoSans.Regular,
  },
  safearea: {
    flex: 1,
    paddingBottom: wp(6),
  },
  container: {
    flex: 1,
  },
  container1: {
    marginTop: hp(1),
    paddingHorizontal: wp(4),
  },
  titleTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    color: assets.darkestgray,
  },
  wrap: {
    marginTop: hp(2),
  },
  btnWrap: {
    paddingHorizontal: wp(4),
    paddingTop: wp(4),
    height: hp(100) - hp(73) - hp(10),
  },
  total: {
    fontFamily: assets.fontFamily.NotoSans.SemiBold,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
  },
  fee: {
    fontSize: assets.fontSizes.h3,
    color: assets.textDarkColor,
  },
  marginTop: {
    marginTop: wp(5),
    borderBottomWidth: 1.3,
    borderColor: "#00000029",
  },
});

export default styles;
