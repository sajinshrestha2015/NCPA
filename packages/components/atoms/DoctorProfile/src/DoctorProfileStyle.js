import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  safearea: { flex: 1, paddingBottom: wp(4) },
  container: {
    marginTop: hp(2),
    alignItems: "center",
  },
  imgIcon: {
    height: wp(35),
    width: wp(35),
    borderRadius: wp(35),
  },
  container1: { paddingHorizontal: wp(12) },
  docName: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h2,
    marginTop: hp(2),
    textAlign: "center",
    color: assets.textDarkColor,
  },
  specWrapper: {
    marginTop: hp(1),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  specStyle: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  specTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    textAlign: "center",
    color: assets.textDarkColor,
  },
  styleDot: {
    marginHorizontal: wp(1),
    height: wp(1.3),
    width: wp(1.3),
    borderRadius: wp(1.3),
    backgroundColor: assets.textDarkColor,
  },
  nmcTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.secondary,
    color: assets.textLighterColor,
    textAlign: "center",
    marginTop: hp(1),
  },
  qualificationView: {
    marginTop: hp(3),
    paddingHorizontal: wp(4),
  },
  qualificationView1: {
    borderBottomWidth: 1,
    borderColor: "#00000029",
    paddingBottom: hp(1),
  },
  qualificationTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h3,
    color: assets.textDarkColor,
  },
  styleQ: {
    flexDirection: "row",
    marginTop: hp(2.5),
  },
  dotQ: {
    height: wp(1.3),
    width: wp(1.3),
    borderRadius: wp(1.3),
    marginTop: hp(1.2),
    backgroundColor: assets.textDarkColor,
  },
  txtQ: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    marginLeft: wp(2),
    color: assets.textDarkColor,
  },
  container2: {
    marginTop: hp(4),
    paddingHorizontal: wp(4),
  },
  container3: {
    borderBottomWidth: 1,
    borderColor: "#00000029",
    paddingBottom: hp(1),
    justifyContent: "space-between",
    flexDirection: "row",
    marginBottom: hp(3),
    backgroundColor: "white",
  },
  txtP: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
  },
  feeTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
  },
  fee: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.h3,
    color: assets.textDarkColor,
  },
  bottom: {
    paddingHorizontal: wp(4),
    paddingTop: wp(4),
  },
  unselectBtn: {
    backgroundColor: assets.textLightColor,
    borderColor: assets.activePrimaryDarkColor,
    borderWidth: 1.8,
  },
  btnTxt: { color: assets.activePrimaryDarkColor },
  BottomView: {
    justifyContent: "flex-end",
  },
  BottomViewBox: {
    height: hp(100) - hp(80),
    backgroundColor: assets.textLightColor,
  },
  webTextStyle: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 16,
    color: assets.textDarkColor,
    lineHeight: 23,
  },
});
