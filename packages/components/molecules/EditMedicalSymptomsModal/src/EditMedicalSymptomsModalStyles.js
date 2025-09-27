import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  modalView: {
    paddingHorizontal: wp(4),
  },
  modalTitle: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h3,
    color: assets.textDarkColor,
  },
  titleWrapper: {
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
  },
  editTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.secondary,
    color: assets.activePrimaryDarkColor,
  },
  medicalTxtInput: {
    textAlignVertical: "top",
    paddingHorizontal: wp(4),
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    borderWidth: 1.8,
    borderColor: assets.activePrimaryDarkColor,
    marginTop: hp(2),
    borderRadius: wp(2),
    paddingTop: wp(2),
    paddingBottom: wp(2),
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
  bottom: {
    paddingHorizontal: wp(4),
  },
});
