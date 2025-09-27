import { StyleSheet, Platform } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  animatedView: {
    width: "100%",
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
  },
  flexDirectionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: hp(1),
    paddingBottom: hp(1),
    alignItems: "center",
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
    // alignItems: "center",
  },
  titleText: {
    fontSize: wp((assets.fontSizes.h4 - 0.5) / 4),
    fontFamily: assets.fontFamily.NotoSans.Bold,
    // lineHeight: 30,
    color: assets.white,
    textAlign: "center",
  },
});
