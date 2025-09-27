import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  main: { flex: 1, backgroundColor: assets.textLightColor },
  container: {
    paddingHorizontal: wp(4),
    backgroundColor: assets.textLightColor,
    paddingBottom: hp(3),
    marginBottom: hp(2),
  },
  titleTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    color: assets.textDarkColor,
    marginTop: hp(3),
  },
  margin: { marginTop: 10 },
  switchLabel: {
    padding: 0,
    fontFamily: assets.fontFamily.NotoSans.Regular,
    color: assets.textDarkColor,
    fontWeight: "normal",
  },
  buttonStyle: { minWidth: wp(44) },
  buttonView: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: hp(2),
    paddingHorizontal: wp(4),
    backgroundColor: assets.textLightColor,
    paddingBottom: hp(1),
  },
  switchStyle1: { justifyContent: "space-between", marginTop: hp(3) },
  labelView: { flex: 1, marginRight: wp(3) },
  styleTxtInput: {
    textAlignVertical: "top",
    paddingHorizontal: wp(3),
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    borderWidth: 1.8,
    borderColor: assets.activePrimaryDarkColor,
    marginTop: hp(3),
    borderRadius: wp(2),
    paddingVertical: hp(2),
    minHeight: hp(15),
    maxHeight: hp(20),
    color: assets.textDarkColor,
  },
  modalChTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.labels,
    color: assets.neutralDarkestColor,
    marginTop: hp(1),
  },
  unitTxt: { textTransform: "lowercase" },
  gap: { height: hp(2), backgroundColor: assets.neutralColor },
});
