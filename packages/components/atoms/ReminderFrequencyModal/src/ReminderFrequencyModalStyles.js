import { StyleSheet } from "react-native";
import * as assets from "@metlife-one/assets";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export const styles = StyleSheet.create({
  DropdownStyle: {
    backgroundColor: assets.textLightColor,
    padding: 8,
    borderRadius: 6,
    minHeight: 64,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "flex-end",
  },
  BorderLine: {
    borderBottomWidth: 1,
    borderColor: assets.activePrimaryDarkColor,
    borderRadius: 4,
    width: "100%",
  },
  placeHolder: {
    color: assets.neutralDarkestColor,
    fontSize: 16,
    fontFamily: assets.fontFamily.NotoSans.Regular,
  },
  focusedStyle: {
    color: assets.neutralDarkestColor,
    fontSize: wp(3),
  },
  listContainer: {
    paddingTop: 5,
  },
  rowItem: {
    padding: 5,
    borderBottomWidth: 1,
    borderColor: assets.neutralDarkColor,
  },
  itemText: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
  },
  DropdownText: {
    padding: 4,
    color: "lightgrey",
  },
  textStyle: {
    fontSize: wp(4),
    lineHeight: 24,
    marginTop: 10,
    fontFamily: assets?.fontFamily?.NotoSans.Regular,
    color: assets.darkestgray,
    // textTransform: "capitalize",
  },
  error: {
    color: "#DB0A5B",
    paddingTop: 2,
    fontSize: 12,
  },
  icon: {
    height: wp(5.5),
    width: wp(5.5),
  },
  durationBoxStyle: {
    paddingHorizontal: wp(4),
    paddingBottom: wp(4),
    paddingTop: wp(2),
  },
  borderBottomStyle: {
    marginHorizontal: wp(4),
    borderBottomColor: assets.neutralDarkColor,
    borderBottomWidth: 0.8,
  },

  listViewTitle: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    color: assets.activePrimaryDarkColor,
    fontSize: assets.fontSizes.h4,
    marginTop: 10,
  },
  listTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    color: assets.textDarkColor,
    fontSize: assets.fontSizes.h4,
    marginTop: 10,
    lineHeight: 24,
  },
  reminderTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: wp(4),
    color: assets.textDarkColor,
    marginTop: hp(2),
  },
  reminderSubTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 12,
    color: assets.textLighterColor,
  },
  padding: {
    paddingHorizontal: wp(4),
    paddingBottom: hp(3),
  },
  btnView: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: hp(3),
    paddingTop: hp(2),
    paddingHorizontal: wp(4),
    backgroundColor: assets.textLightColor,
  },
  styleBtn: {
    marginHorizontal: wp(4),
  },
});
