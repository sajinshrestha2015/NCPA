import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  paddingView: { paddingHorizontal: wp(4) },
  titleTxt: {
    fontSize: 19,
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    marginTop: hp(2),
    color: assets.textDarkColor,
  },
  descriptionTxt: {
    fontSize: 16,
    fontFamily: assets.fontFamily.MetLifeCircular.Normal,
    marginTop: hp(1.5),
    color: assets.textDarkColor,
  },
  wrapperView: { marginTop: hp(2) },
  btnView: { marginTop: hp(2) },
});
