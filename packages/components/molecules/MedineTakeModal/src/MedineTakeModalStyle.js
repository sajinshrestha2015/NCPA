import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  padding: { paddingHorizontal: wp(4) },
  medicineName: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h3,
    color: assets.textDarkColor,
    marginTop: hp(2),
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
    marginTop: hp(2),
  },
  icon: { height: wp(6), width: wp(6) },
  styleTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
    marginLeft: hp(1),
  },
  buttonStyle: { minWidth: wp(44) },
  buttonView: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: hp(3),
  },
});
