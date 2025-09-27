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
    width: wp(92),
    marginTop: hp(2),
    alignSelf: "center",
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
  cardView1: { justifyContent: "space-between", flexDirection: "row" },
  hospitalNameView: { width: wp(55) },
  hospitalNameTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
  },
  locationTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.labels,
    color: assets.textColor,
    marginTop: hp(1),
  },
  distanceView: {
    backgroundColor: assets.neutralColor,
    paddingHorizontal: wp(3),
    borderRadius: wp(6),
    height: hp(3.5),
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: wp(2),
  },
  pinIcon: {
    tintColor: assets.primaryLightColor,
    height: wp(4.5),
    width: wp(4.5),
  },
  distanceTxt: {
    marginLeft: wp(1),
    fontSize: assets.fontSizes.h4,
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    color: assets.darkestgray,
  },
  viewMapContainer: {
    flex: 1,
    marginTop: hp(3),
  },
  mapView: { flex: 1 },
  mapTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.secondary,
    color: assets.activePrimaryDarkColor,
  },
  priceTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
  },
  deliveryChargeTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.labels,
    color: assets.textColor,
  },
});
