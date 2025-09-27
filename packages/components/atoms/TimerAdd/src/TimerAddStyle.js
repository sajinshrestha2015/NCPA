import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  container: {
    borderWidth: 2,
    borderColor: assets.activePrimaryDarkColor,
    borderRadius: wp(6),
    flexDirection: "row",
    alignItems: "center",
    height: wp(10),
    paddingHorizontal: wp(3),
    width: wp(28),
  },
  styleIcon: { height: wp(5), width: wp(5) },
  styleTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 14,
    marginLeft: wp(1),
    color: assets.textDarkColor,
  },
  timeView: {
    borderRadius: wp(6),
    flexDirection: "row",
    alignItems: "center",
    height: wp(10),
    paddingHorizontal: wp(3),
    backgroundColor: assets.activePrimaryDarkColor,
    marginRight: wp(3),
  },
  timeTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.secondary,
    color: assets.textLightColor,
  },
});
