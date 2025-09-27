import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";
export default styles = StyleSheet.create({
  main: { flex: 1, backgroundColor: assets.textLightColor },
  container: {
    backgroundColor: assets.textLightColor,
    paddingVertical: wp(5),
    paddingHorizontal: wp(4),
    marginTop: wp(4),
  },
  titleTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    color: assets.textDarkColor,
    marginTop: hp(3),
  },
  margin: { marginTop: 10 },
  lineView: {
    borderBottomWidth: 1,
    borderColor: assets.gray,
    marginTop: hp(2),
  },
  switchStyle: { justifyContent: "space-between" },
  switchStyle1: { justifyContent: "space-between", marginTop: hp(3) },

  switchLabel: {
    padding: 0,
    fontFamily: assets.fontFamily.NotoSans.Regular,
    color: assets.textDarkColor,
    fontWeight: "normal",
  },
  labelView: { flex: 1, marginRight: wp(3) },
  container1: {
    backgroundColor: assets.textLightColor,
    paddingTop: wp(5),
    paddingBottom: wp(5),
  },
  spacerow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: wp(4),
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  dropIcon: { height: wp(6), width: wp(6) },
  trackerTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: 14,
    color: assets.textDarkColor,
    marginLeft: wp(1),
  },
  styleTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: 14,
    color: assets.activePrimaryDarkColor,
    marginLeft: wp(1),
  },
  left: { marginLeft: wp(4), marginTop: hp(2) },
  numeric: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: 28,
    color: assets.textDarkColor,
  },
  ml: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 14,
    color: assets.textDarkColor,
  },
  glassWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: hp(1),
  },
  glassIcon: {
    width: wp(13),
    marginLeft: wp(3),
    marginTop: hp(2),
    height: wp(15),
  },
  noteTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 14,
    color: assets.darkgray,
    marginLeft: wp(4),
    marginTop: hp(1),
  },
  container2: {
    marginTop: wp(5),
    borderTopWidth: 1.4,
    borderColor: assets.gray,
    marginHorizontal: wp(4),
  },
  container3: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: hp(3),
  },
  flex: { flex: 1 },
  styleTxt1: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    color: assets.textDarkColor,
    fontSize: 14,
    lineHeight: 18,
  },
  iconG: { width: wp(14), height: wp(14), marginLeft: wp(3) },
  styleTxt2: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: 14,
    color: assets.activePrimaryDarkColor,
    marginTop: hp(2),
  },
});
