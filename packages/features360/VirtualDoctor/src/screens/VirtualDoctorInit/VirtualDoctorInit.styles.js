import { COLORS } from "@metlife-one/colors/src";
import { StyleSheet, Dimensions, Platform } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  imgView: {
    width: "100%",
  },

  btn: {
    width: 150,
    padding: 15,
  },

  imgContainer: {
    width: "100%",
    // height: wp(99),
  },

  blueContainer: {
    width: "100%",
    paddingVertical: wp(12),
    backgroundColor: assets.primaryColor,
    justifyContent: "center",
    alignItems: "center",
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

  eligibleText: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h3,
    color: assets.darkestgray,
  },
  seeAllText: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.secondary,
    color: assets.activePrimaryDarkColor,
  },
  eligibleDetail: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    // paddingHorizontal: 16,
    color: assets.textDarkColor,
    marginVertical: 10,
  },

  registerButton: {
    width: "100%",
    backgroundColor: assets.white,
    borderColor: assets.activePrimaryDarkColor,
    borderWidth: 2,
  },

  loginButton: {
    borderWidth: 2,
    borderColor: assets.activePrimaryDarkColor,
  },

  textStyle: {
    color: assets.activePrimaryDarkColor,
    // marginStart: 20,
    // marginTop: 16,
    // marginBottom: 15,
    // marginRight: 20,
  },

  productCardContainer: {
    marginTop: 10,
  },

  // bottomContainer: {
  //   flexDirection: "row",
  //   flex: 1,
  //   marginTop: 30,
  //   backgroundColor: "white",
  //   paddingVertical: 20,
  //   justifyContent: "space-evenly"
  // },

  bottomRowContainer: {
    width: "45%",
  },

  eligibleUserContainer: {
    flexDirection: "row",
    width: wp(92),
    marginTop: 30,
    // backgroundColor: 'red',
    alignSelf: "center",
  },
  LockView: {
    height: wp(5),
    width: wp(5),
    backgroundColor: assets.textLightColor,
    borderRadius: wp(1),
    justifyContent: "center",
    alignItems: "center",
  },
  shadedContainer: {
    paddingHorizontal: wp(5),
    flexDirection: "row",
    justifyContent: "center",
    backgroundColor: assets.textDarkColor,
  },
  lockIcon: {
    height: hp(5),
    width: wp(5),
    marginRight: hp(1.23),
    marginLeft: hp(1.23),
    marginTop: Platform.OS === "android" ? hp(0.3) : hp(0),
    marginBottom: Platform.OS === "android" ? hp(0.3) : hp(0),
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

  viewWrap: {
    backgroundColor: assets.textDarkColor,
    alignItems: "center",
    paddingVertical: 21,
    paddingHorizontal: wp(4),
  },
  row: { flexDirection: "row", alignItems: "center", paddingHorizontal: wp(4) },
});
