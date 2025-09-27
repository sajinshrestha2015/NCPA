import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    // backgroundColor: assets.textLightColor,
  },
  titleText: {
    fontSize: 16,
    fontFamily: assets.fontFamily.NotoSans.SemiBold,
    color: assets.textDarkColor,
    lineHeight: 23,
  },
  valueText: {
    fontSize: 19,
    color: assets.textDarkColor,
  },
  paddingTop: {
    paddingTop: wp(5),
  },
  totalView: {
    justifyContent: "space-between",
    flexDirection: "row",
    borderBottomWidth: 1.3,
    borderColor: "#00000029",
    paddingBottom: wp(1),
    marginTop: hp(3),
  },
  total: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
  },
  fee: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.h3,
  },
  padding: { paddingHorizontal: wp(4) },
  noteTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
  },

  styleBox: {
    height: wp(6),
    width: wp(6),
    borderWidth: 1.5,
    borderRadius: wp(1),
    borderColor: assets.textLighterColor,
    justifyContent: "center",
    alignItems: "center",
    marginRight: wp(2),
    marginTop: hp(0.3),
  },
  tickIcon: {
    height: wp(4),
    width: wp(4),
  },
  CheckBoxWrapper: {
    flexDirection: "row",
    marginTop: hp(2),
  },
  txtWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: wp(83),
  },

  hypertext: {
    color: assets.activePrimaryDarkColor,
    fontSize: assets.fontSizes.h4,
    fontFamily: assets.fontFamily.NotoSans.Bold,
  },
  normalText: {
    color: assets.textDarkColor,
    fontSize: assets.fontSizes.h4,
    fontFamily: assets.fontFamily.NotoSans.Regular,
  },
  styleBtn: { marginTop: hp(3) },
  modalView: { paddingHorizontal: wp(4) },
  modalTitle: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h3,
  },
  modalTxt: {
    marginTop: hp(3),
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.labels,
    marginLeft: wp(2),
  },
  modalTxtInput: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    borderBottomWidth: 1.8,
    borderColor: assets.activePrimaryDarkColor,
    marginTop: hp(-1),
    paddingHorizontal: wp(2),
  },
  modalBtn: { marginTop: hp(5) },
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
    paddingHorizontal: wp(3),
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    borderWidth: 1.8,
    borderColor: assets.activePrimaryDarkColor,
    marginTop: hp(2),
    borderRadius: wp(2),
    paddingVertical: hp(2.5),
    minHeight: hp(23),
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
  bottom: {
    position: "absolute",
    left: wp(4),
    right: wp(4),
    bottom: hp(8),
  },

  imgWrapper: {
    borderBottomWidth: 1.8,
    borderColor: "#00000029",
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: hp(2.5),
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
  styleImg: { height: wp(8), width: wp(8) },
  safearea: { flex: 1, paddingBottom: wp(4) },
  container: { flex: 1 },
  container1: { marginTop: hp(1), paddingHorizontal: wp(4) },
  titleTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
  },
  wrap: { marginTop: hp(2) },
  btnWrap: {
    justifyContent: "flex-end",
    marginHorizontal: wp(4),
  },
  marginTop: {
    marginTop: wp(5),
    borderBottomWidth: 1.3,
    borderColor: "#00000029",
  },
});
