import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";
export default styles = StyleSheet.create({
  safearea: { flex: 1 },
  main: { flex: 1, backgroundColor: assets.textLightColor },
  padding: { paddingHorizontal: wp(4) },
  infoView: { marginTop: hp(2) },
  noteTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.secondary,
    color: assets.textDarkColor,
  },
  bottom: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: wp(4),
  },
  styleBtn: { width: wp(92) },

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
    paddingHorizontal: wp(4),
  },
  modalTime: { paddingHorizontal: wp(4) },
  modalTimeView: {
    paddingVertical: hp(2),
    borderBottomWidth: 1,
    borderColor: "#00000012",
  },
  modalTimeTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
  },
  top: { marginTop: 25 },
});
