import { Platform, StyleSheet } from "react-native";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  shadedContainer: {
    paddingHorizontal: wp(5),
    flexDirection: "row",
    justifyContent: "center",
    backgroundColor: assets.textDarkColor,
  },
  onlyEligibleText: {
    color: assets.textLightColor,
    marginTop: wp(2.5),
    marginBottom: wp(2.5),
    paddingRight: 10,
    textAlign: "left",
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.secondary,
  },
  blueContainer: {
    width: "100%",
    height: hp(25),
    backgroundColor: assets.blue1,
    justifyContent: "center",
    alignItems: "center",
  },
  blueContainerText: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h2,
    color: assets.white,
    marginVertical: 10,
  },

  blueContainerTextDetail: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    color: assets.white,
    textAlign: "center",
    alignSelf: "center",
  },
  eligibleUserContainer: {
    flexDirection: "row",
    width: wp(92),
    marginTop: 30,
    // backgroundColor: 'red',
    alignSelf: "center",
  },
  eligibleText: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h3,
    color: assets.darkestgray,
  },
  seeAllText: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.secondary,
    color: assets.blue2,
  },
  eligibleDetail: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    // paddingHorizontal: 16,
    color: assets.textDarkColor,
    marginVertical: 10,
  },
  lockIcon: {
    height: hp(5),
    width: wp(5),
    marginRight: hp(1.23),
    marginLeft: hp(1.23),
    marginTop: Platform.OS === "android" ? hp(0.3) : hp(0),
    marginBottom: Platform.OS === "android" ? hp(0.3) : hp(0),
  },
});
