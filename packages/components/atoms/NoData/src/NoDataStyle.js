import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";
export default styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  styleTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h3,
    color: assets.textDarkColor
  },
  styleTxt1: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.secondary,
    color: assets.textDarkColor
  },
});
