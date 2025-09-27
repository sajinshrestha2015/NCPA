import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    paddingBottom: wp(4),
  },
  titleText: {
    fontSize: 16,
    fontFamily: assets.fontFamily.NotoSans.SemiBold,
    color: assets.textDarkColor,
    lineHeight: 23,
  },
  valueText: {
    fontSize: 19,
    color: assets.textDarkColor,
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
    color: assets.textDarkColor,
  },
  wrap: {
    marginTop: hp(2),
  },
  btnWrap: {
    // justifyContent: "flex-end",
    // flex: 1,
    // marginHorizontal: wp(4),
    paddingHorizontal: wp(4),
    paddingTop: wp(4),
    height: hp(100) - hp(73) - hp(10),
  },
  styleLine: {
    borderBottomWidth: 1,
    marginTop: hp(2),
    borderColor: "#00000029",
  },
});

export default styles;
