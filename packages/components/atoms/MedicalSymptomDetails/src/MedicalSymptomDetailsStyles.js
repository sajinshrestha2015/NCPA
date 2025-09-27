import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  cardView: {
    paddingHorizontal: wp(4),
    backgroundColor: assets.textLightColor,
    paddingBottom: hp(2),
  },
  container1: {
    justifyContent: "space-between",
    flexDirection: "row",
    borderBottomWidth: 1.3,
    borderColor: "#00000029",
    paddingBottom: wp(1),
    marginTop: hp(3),
  },
  headingTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h3,
    color: assets.textDarkColor,
  },
  editTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.secondary,
    color: assets.activePrimaryDarkColor,
  },
  labelTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.secondary,
    color: assets.textLighterColor,
    marginTop: hp(2),
  },
  msgTxt: {
    fontFamily: assets.fontFamily.NotoSans.SemiBold,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
    marginTop: hp(0.5),
  },
  styleM: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    marginTop: hp(1.5),
  },
  styleM1: { flex: 0.95, flexDirection: "row" },
  txtM: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.h4,
    color: assets.black,
  },
  txtM1: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.h4,
    color: assets.activePrimaryDarkColor,
    marginLeft: wp(2),
  },
  styleImg: { height: wp(8), width: wp(8) },
  crossTouch: {
    flex: 0.1,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    paddingHorizontal: wp(4),
  },
  fileStyle: {
    height: "100%",
    width: "100%",
    resizeMode: "contain",
  },
  crossIcon: {
    height: hp(3),
    width: hp(3),
  },
  previewModal: {
    marginHorizontal: 0,
    marginVertical: 0,
    backgroundColor: assets.black,
  },
});
