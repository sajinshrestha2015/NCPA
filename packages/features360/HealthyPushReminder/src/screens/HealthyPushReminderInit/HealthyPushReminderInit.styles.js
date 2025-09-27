import { StyleSheet, Dimensions } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: assets.textLightColor,
    // borderWidth: 2,
  },

  imgContainer: {
    width: "100%",
    height: wp(110),
  },

  blueContainer: {
    width: "100%",
    backgroundColor: assets.primaryColor,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: wp(11),
    paddingBottom: wp(16),
  },
  blueContainerText: {
    textAlign: "center",
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h2,
    color: assets.textLightColor,
  },
  blueContainerSubText: {
    textAlign: "center",
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    color: assets.textLightColor,
    marginTop: hp(2),
    lineHeight: 22,
  },
  LockView: {
    height: wp(5),
    width: wp(5),
    backgroundColor: assets.textLightColor,
    borderRadius: wp(1),
    justifyContent: "center",
    alignItems: "center",
    marginTop: hp(0.2),
  },
  lockIcon: {
    height: wp(3),
    width: wp(3),
    tintColor: assets.primaryDarkColor,
  },
  viewWrap: {
    backgroundColor: assets.textDarkColor,
    paddingVertical: wp(3),
    paddingHorizontal: wp(4),
    flexDirection: "row",
  },
  onlyEligibleText: {
    color: "white",
    marginLeft: wp(3),
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.secondary,
  },
});
