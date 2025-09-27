import { StyleSheet, Platform } from "react-native";
import * as assets from "@metlife-one/assets";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export const styles = StyleSheet.create({
  flexDirectionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: hp(1),
    paddingBottom: hp(1),
  },

  imageShadeStyle: {
    width: "100%",
    position: "absolute",
  },
  backButtonStyle: {
    flex: 0.2,
    justifyContent: "center",
    alignItems: "center",
  },
  backIcon: {
    height: 24,
    width: 24,
    tintColor: assets.white,
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
  },
  titleText: {
    // fontSize: assets.fontSizes.h4,
    // fontSize: assets.fontSizes.h4,
    // fontSize: wp((assets.fontSizes.h4 - 0.5) / 4),
    fontFamily: assets.fontFamily.NotoSans.Bold,
    color: assets.white,
    textAlign: "center",
    fontSize: 14,
  },
});
