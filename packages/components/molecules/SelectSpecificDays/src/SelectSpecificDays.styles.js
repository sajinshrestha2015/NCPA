import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export const styles = StyleSheet.create({
  padding: { paddingTop: wp(5) },
  view: {
    borderBottomWidth: 1,
    paddingBottom: hp(2),
    borderColor: assets.neutralDarkColor,
  },
  styleTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
  },
});
