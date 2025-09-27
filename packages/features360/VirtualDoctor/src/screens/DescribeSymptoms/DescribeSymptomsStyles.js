import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  safearea: { flex: 1 },
  container: { flex: 1, backgroundColor: assets.textLightColor },
  container1: { paddingHorizontal: wp(4), marginTop: hp(2) },
  styleTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
  },
  styleTxtInput: {
    textAlignVertical: "top",
    paddingHorizontal: wp(3),
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    borderWidth: 1.8,
    borderColor: assets.activePrimaryDarkColor,
    marginTop: hp(2),
    borderRadius: wp(2),
    paddingVertical: hp(2),
    minHeight: hp(20),
    maxHeight: hp(40),
    color: assets.textDarkColor,
  },
  modalChTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.labels,
    color: assets.neutralDarkestColor,
    marginTop: hp(1),
  },
  uploadView: {
    borderWidth: 1.8,
    borderColor: assets.activePrimaryDarkColor,
    paddingHorizontal: wp(4),
    width: wp(50),
    marginTop: hp(2),
    paddingVertical: hp(1.3),
    borderRadius: wp(2),
    flexDirection: "row",
  },
  uploadIcon: {
    tintColor: assets.activePrimaryDarkColor,
    height: wp(4),
    width: wp(4),
    marginRight: wp(2),
  },

  styleBtn: {
    paddingHorizontal: wp(4),
    justifyContent: "space-between",
    flexDirection: "row",
    paddingTop: wp(4),
  },
  skipBtn: {
    width: wp(44),
    borderWidth: 2,
    borderColor: assets.activePrimaryDarkColor,
  },
  nxtBtn: { width: wp(44) },
  modalView: { paddingHorizontal: wp(4) },
  modalTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h2,
  },
  modalTxt1: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    marginTop: hp(1),
  },
  modalBtn: {
    position: "absolute",
    bottom: hp(8),
  },
  editTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.secondary,
    color: assets.activePrimaryDarkColor,
  },
});
