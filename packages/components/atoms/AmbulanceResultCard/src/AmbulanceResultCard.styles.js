import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  detailCard: {
    paddingVertical: wp(3),
  },
  borderBottomLine: {
    borderBottomWidth: 1,
    borderColor: assets.neutralDarkColor,
    marginTop: wp(4.5),
  },

  detailCard1: {
    justifyContent: "space-between",
    flexDirection: "row",
  },
  detailCard2: { flex: 1 },
  nameH: {
    fontSize: assets.fontSizes.h3,
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    color: assets.darkestgray,
  },
  distanceCard: {
    backgroundColor: assets.neutralColor,
    paddingHorizontal: wp(3),
    borderRadius: wp(6),
    height: hp(4),
    flexDirection: "row",
    alignItems: "center",
    color: assets.darkestgray,
  },
  pinIcon: {
    tintColor: assets.primaryLightColor,
    height: wp(4),
    width: wp(4),
  },
  distanceTxt: {
    marginLeft: wp(1),
    fontSize: assets.fontSizes.secondary,
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    color: assets.darkestgray,
  },
  locationCard: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 5,
  },
  pinIcon1: {
    tintColor: assets.activePrimaryDarkColor,
    height: wp(4.5),
    width: wp(4.5),
    alignSelf: "flex-start",
  },
  locationTxt: {
    fontSize: assets.fontSizes.secondary,
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    marginLeft: wp(1),
    color: assets.darkestgray,
  },
  ambView: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: hp(2),
  },
  ambTxt: {
    fontSize: assets.fontSizes.labels,
    color: assets.neutralDarkestColor,
    fontFamily: assets.fontFamily.NotoSans.Regular,
  },
  numberTxt: {
    color: assets.activePrimaryDarkColor,
    fontFamily: assets.fontFamily.NotoSans.Bold,
    marginLeft: wp(3),
    fontSize: assets.fontSizes.body,
  },
});
