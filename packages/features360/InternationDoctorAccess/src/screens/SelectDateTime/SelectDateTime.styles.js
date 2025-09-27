import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: assets.textLightColor,
  },
  contentContainer: {
    flex: 1,
  },
  padding: {
    paddingHorizontal: wp(4),
  },
  infoView: {
    marginTop: hp(2),
  },
  noteTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.secondary,
    color: assets.textDarkColor,
  },
  top: {
    marginTop: 25,
  },
  bottom: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: wp(4),
  },
});
