import { StyleSheet, Dimensions } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

const deviceWidth = Dimensions.get("screen").width;

export default styles = StyleSheet.create({
  main: { flex: 1, backgroundColor: assets.textLightColor },
  padding: { paddingHorizontal: wp(4), marginTop: hp(3.6) },
  queTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: wp(6.5),
    color: assets.textDarkColor,
  },
  ansTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: wp(4.2),
    color: assets.textDarkColor,
  },

  pointView: {
    flexDirection: "row",
    alignItems: "center",
  },
  dot: {
    height: wp(1),
    width: wp(1),
    borderRadius: wp(1),
    backgroundColor: assets.textDarkColor,
    marginRight: wp(1.5),
  },

  styleTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: wp(6.5),
    color: assets.textDarkColor,
    textAlign: "center",
    marginTop: hp(3),
  },
  styleTxt1: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: wp(4),
    color: assets.textDarkColor,
    textAlign: "center",
    marginTop: hp(3),
  },
  icon: {
    height: wp(6),
    width: wp(6),
    tintColor: assets.activePrimaryDarkColor,
  },
  paddingTop: {
    paddingHorizontal: wp(4),
    marginTop: hp(3.6),
  },
  row: {
    position: "absolute",
    flexDirection: "row",
    alignItems: "center",
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
  },
  imgView: {
    width: wp(80.5),
    alignItems: "center",
    justifyContent: "center",
  },
  styleImg: { height: wp(73), width: wp(73) },
  imgTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h2,
    color: assets.textDarkColor,
    textAlign: "center",
  },
  textView: { position: "absolute" },
  top1: { marginTop: hp(1) },
  top2: { marginTop: hp(2) },
  top3: { marginTop: hp(3) },
  top5: { marginTop: hp(5) },
  centerImgContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: deviceWidth - 2 * wp(18) - wp(4),
  },
});
