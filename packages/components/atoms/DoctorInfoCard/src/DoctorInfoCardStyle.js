import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  cardView: {
    borderColor: assets.activePrimaryDarkColor,
    paddingVertical: wp(5),
    paddingHorizontal: wp(4),
    backgroundColor: assets.textLightColor,
    marginTop: hp(1),
    marginBottom: hp(1),
    //width: wp(92),
    //alignSelf: "center",
    borderRadius: wp(2),
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.17,
    shadowRadius: 2.54,
    elevation: 3,
  },
  styleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  styleRow1: { flexDirection: "row" },
  statusView: {
    alignItems: "center",
    paddingHorizontal: wp(3),
    paddingVertical: wp(1.5),
    borderRadius: wp(2),
    marginBottom: hp(1.5),
  },
  statusTxt: {
    color: assets.textLightColor,
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.labels,
  },
  //styleView: { width: wp(92) - wp(16) - wp(16) },
  styleView: {
    width: wp(50),
  },
  docName: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
  },
  docSpec: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.secondary,
    color: assets.textDarkColor,
  },
  nmcTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.labels,
    color: assets.textLighterColor,
  },
  feeTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    marginTop: hp(2),
    color: assets.textDarkColor,
  },
  fee: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.h3,
    color: assets.textDarkColor,
  },
  styleRow2: {
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  circleImg: {
    height: wp(16),
    width: wp(16),
    borderRadius: wp(16),
  },
  styleTxt: {
    color: assets.activePrimaryDarkColor,
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.secondary,
  },
  withCampaignFeeTxt: {
    textDecorationLine: "line-through",
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.secondary,
  },
});
