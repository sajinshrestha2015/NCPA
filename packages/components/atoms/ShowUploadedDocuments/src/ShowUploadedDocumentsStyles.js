import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  imgWrapper: {
    borderBottomWidth: 1.8,
    borderColor: "#00000029",
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    paddingTop: hp(2.5),
    paddingBottom: hp(1.5),
  },
  imgWrapper1: { flexDirection: "row", alignItems: "center" },
  docTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    marginLeft: wp(2),
  },
  trashIcon: {
    tintColor: assets.activePrimaryDarkColor,
    height: wp(6),
    width: wp(6),
  },
  styleImg: { height: wp(10), width: wp(10) },
});
