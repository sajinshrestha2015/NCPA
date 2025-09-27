import { StyleSheet, Dimensions } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: assets.primaryColor,
    width: Dimensions.get("screen").width,
  },
  imageContainer: {
    flex: 0.65,
  },
  imageShadeStyle: {
    height: "100%",
    width: "100%",
  },
  flexDirectionRow: {
    flexDirection: "row",
  },
  contentContainer: {
    flex: 0.35,
    paddingHorizontal: wp(4),
  },
  backButtonStyle: {
    justifyContent: "center",
    paddingLeft: 16,
  },
  backIcon: {
    height: 24,
    width: 24,
    tintColor: assets.white,
  },
  textContainer: {
    flex: 1,
    alignItems: "center",
  },
  titleText: {
    fontSize: 16,
    fontFamily: assets.fontFamily.NotoSans.Bold,
    lineHeight: 30,
    color: assets.white,
  },
  textStyle: {
    color: assets.white,
    textAlign: "center",
  },
  highlightedText: {
    color: assets.white,
    marginLeft: 10,
    fontSize: assets.fontSizes.h4,
    fontFamily: assets.fontFamily.NotoSans.Bold,
  },
  subTxt: {
    textAlign: "center",
    fontFamily: assets.fontFamily.NotoSans.Regular,
    marginTop: hp(3),
    color: assets.white,
    fontSize: 16,
  },
});
