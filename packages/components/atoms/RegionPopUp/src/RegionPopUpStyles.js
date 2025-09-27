import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  searchView: {
    borderBottomWidth: 1.8,
    borderColor: assets.activePrimaryDarkColor,
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: wp(4),
  },
  inputView: { width: wp(78) },
  searchIcon: {
    height: wp(5),
    width: wp(5),
    marginLeft: wp(5),
    tintColor: assets.activePrimaryDarkColor,
  },
  cuurentLocView: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(2.5),
    borderBottomWidth: 1,
    borderColor: "#00000029",
    justifyContent: "center",
  },
  locViewTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    color: assets.neutralDarkerColor,
    fontSize: assets.fontSizes.h4,
  },
  locViewRow: { flexDirection: "row", marginTop: hp(0.5) },
  styleIcon: { height: wp(4), width: wp(4) },
  locView: {
    marginLeft: wp(3),
    width: wp(78),
  },
  linkTxt: { margin: 0, padding: 0 },
  locViewTxt1: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    color: assets.textLighterColor,
    fontSize: assets.fontSizes.labels,
  },
  locViewTxt2: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    color: assets.activePrimaryDarkColor,
    fontSize: assets.fontSizes.labels,
  },
  listView: {
    paddingVertical: hp(2.5),
    paddingHorizontal: wp(4),
    borderBottomWidth: 1,
    borderColor: "#00000029",
    justifyContent: "center",
  },
  listViewTitle: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    color: assets.activePrimaryDarkColor,
    fontSize: assets.fontSizes.h4,
  },
  listTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    color: assets.textDarkColor,
    fontSize: assets.fontSizes.h4,
  },
});
