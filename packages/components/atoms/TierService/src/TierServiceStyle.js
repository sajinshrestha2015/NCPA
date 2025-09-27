import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";
export default styles = StyleSheet.create({
  container: {
    paddingVertical: hp(2),
    borderColor: assets.neutralDarkColor,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  centerRow: { flexDirection: "row", alignItems: "center" },
  titleTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
  },
  icon: {
    height: wp(5),
    width: wp(5),
    marginLeft: wp(1),
  },
  box: {
    borderWidth: 2,
    borderRadius: wp(2),
    borderColor: assets.textLighterColor,
    height: hp(3.5),
    paddingHorizontal: wp(3),
    alignItems: "center",
    justifyContent: "center",
  },
  boxTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.labels,
    color: assets.textDarkColor,
  },
  dataView: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: hp(1),
  },
  dot: {
    height: wp(1),
    width: wp(1),
    borderRadius: wp(1),
    backgroundColor: assets.textDarkColor,
    marginRight: wp(1.5),
  },
  styleTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
  },
});
