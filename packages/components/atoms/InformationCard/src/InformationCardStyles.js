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
  infoWrapper: {
    flexDirection: "row",
    marginTop: hp(2),
  },
  titleView: { width: wp(18) },
  titleTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.labels,
    color: assets.neutralDarkestColor,
    lineHeight: 17,
  },
  valueView: { flex: 1, marginLeft: wp(2) },
  valueTxt: {
    fontFamily: assets.fontFamily.NotoSans.SemiBold,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
    lineHeight: 23,
  },
  container1: {
    justifyContent: "space-between",
    flexDirection: "row",
    borderBottomWidth: 1.3,
    borderColor: "#00000029",
    paddingBottom: wp(1),
    marginTop: hp(3),
  },
  noteTxt: {
    marginTop: hp(1.5),
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
  },
  noteTxt1: { fontFamily: assets.fontFamily.NotoSans.Bold },
  marginTop: {
    marginTop: hp(1.5),
  },
});
