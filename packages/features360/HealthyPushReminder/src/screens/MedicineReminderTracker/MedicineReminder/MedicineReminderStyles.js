import { StyleSheet, Platform } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: assets.neutralColor,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: assets.textLightColor,
  },
  header: {
    marginBottom: hp(1),
    backgroundColor: assets.textLightColor,
    paddingHorizontal: wp(4),
    paddingTop: wp(5),
    paddingBottom: wp(4),
    height: 116,
    position: "absolute",
    top: 0,
    right: 0,
    left: 0,
  },
  rowSelf: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
  },
  closeIcon: {
    height: wp(6),
    width: wp(6),
    tintColor: assets.activePrimaryDarkColor,
  },
  closeIcon1: {
    height: wp(6),
    width: wp(6),
    tintColor: assets.activePrimaryDarkColor,
    transform: [{ rotate: "180deg" }],
  },
  dateTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: 14,
    color: assets.activePrimaryDarkColor,
    marginHorizontal: wp(5),
  },
  space: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: hp(3),
  },
  row: { alignItems: "center", flexDirection: "row" },
  medicineIcon: { height: wp(7), width: wp(7) },
  medicineTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: 14,
    color: assets.textDarkColor,
    marginLeft: wp(2),
  },
  editTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: 14,
    color: assets.activePrimaryDarkColor,
  },
  padding: { paddingHorizontal: wp(4) },
  time: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h3,
    color: assets.textDarkColor,
    marginBottom: hp(2),
    marginTop: wp(2),
  },

  bottom: {
    paddingHorizontal: wp(4),
    backgroundColor: assets.textLightColor,
    justifyContent: "flex-end",
    paddingBottom: Platform.OS === "android" ? hp(2) : hp(3),
    paddingTop: hp(1.5),
  },
});
