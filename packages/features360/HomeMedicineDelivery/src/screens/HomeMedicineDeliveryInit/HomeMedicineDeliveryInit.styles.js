import { StyleSheet, Platform } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: assets.textLightColor,
  },

  imgContainer: {
    width: "100%",
    height: wp(101),
  },

  blueContainer: {
    width: "100%",
    paddingTop: Platform.OS === "ios" ? wp(18) : wp(15),
    paddingBottom: Platform.OS === "ios" ? wp(20) : wp(17),
    backgroundColor: assets.primaryColor,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: wp(4),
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
  onlyEligibleText: {
    color: "white",
    marginLeft: wp(3),
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.secondary,
  },

  LockView: {
    height: wp(5),
    width: wp(5),
    backgroundColor: assets.textLightColor,
    borderRadius: wp(1),
    justifyContent: "center",
    alignItems: "center",
  },
  lockIcon: {
    height: wp(3),
    width: wp(3),
    tintColor: assets.primaryDarkColor,
  },
  viewWrap: {
    backgroundColor: assets.textDarkColor,
    alignItems: "center",
    paddingVertical: Platform.OS === "ios" ? wp(5) : wp(3),
    paddingHorizontal: wp(4),
  },
  row: { flexDirection: "row", paddingHorizontal: wp(4) },

  eligibleText: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h3,
    color: assets.darkestgray,
  },
});
