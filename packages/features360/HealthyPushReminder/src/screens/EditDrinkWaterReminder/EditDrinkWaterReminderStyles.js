import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";
export default styles = StyleSheet.create({
  main: { flex: 1, backgroundColor: assets.textLightColor },
  container: {
    backgroundColor: assets.textLightColor,
    paddingHorizontal: wp(4),
  },
  titleTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    color: assets.textDarkColor,
    marginTop: hp(2),
  },
  margin: { marginTop: 10 },
  switchView: {
    borderBottomWidth: 1.4,
    borderColor: assets.gray,
    paddingBottom: hp(2),
  },
  switchStyle: { justifyContent: "space-between" },
  switchStyle1: { justifyContent: "space-between", marginTop: hp(3) },
  switchLabel: {
    padding: 0,
    fontFamily: assets.fontFamily.NotoSans.Regular,
    color: assets.textDarkColor,
    fontWeight: "normal",
  },
  labelView: { flex: 1, marginRight: wp(3) },
  top: { marginTop: hp(2) },
});
