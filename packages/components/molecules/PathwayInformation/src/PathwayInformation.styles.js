import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center" },
  box: {
    height: wp(5),
    width: wp(5),
    borderRadius: wp(1),
    marginRight: wp(3),
    backgroundColor: assets.primaryDarkColor,
  },
  titleTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h3,
    color: assets.textDarkColor,
  },
  description: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
    marginTop: hp(2),
  },
  serviceView: {
    borderBottomWidth: 1,
    borderColor: assets.neutralDarkColor,
    marginTop: hp(3),
    paddingBottom: hp(1),
  },
  serviceTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
  },
  info: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    marginTop: hp(1),
    color: assets.textDarkColor,
  },
  padding: { paddingHorizontal: wp(4) },
});
