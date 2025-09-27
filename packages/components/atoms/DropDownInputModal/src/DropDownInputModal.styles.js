import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export const styles = StyleSheet.create({
  container: {
    height: 64,
    width: "100%",
    justifyContent: "flex-end",
    backgroundColor: assets.textLightColor,
  },
  DropdownStyle: {
    height: 42,
    width: "100%",
    justifyContent: "space-between",
    flexDirection: "row",
  },
  BorderLine: {
    borderBottomWidth: 1,
    borderColor: assets.activePrimaryDarkColor,
    borderRadius: 4,
    width: "100%",
  },
  input: {
    height: 40,
    justifyContent: "center",
  },
  placeHolder: {
    color: assets.neutralDarkestColor,
    fontSize: 16,
  },
  focusedStyle: {
    color: assets.neutralDarkestColor,
    fontSize: 12,
    height: 20,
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
    padding: 5,
    fontFamily: assets.fontFamily.NotoSans.Regular,
  },
  DropdownText: {
    padding: 4,
    color: "lightgrey",
  },
  textStyle: {
    fontSize: 16,
    // lineHeight: 24,
    // marginTop: 10,
    fontFamily: assets?.fontFamily?.NotoSans.Regular,
    color: assets.darkestgray,
    textTransform: "capitalize",
  },
  error: {
    color: "#DB0A5B",
    paddingTop: 2,
    fontSize: 12,
  },
  listView: {
    paddingVertical: hp(2.5),
    paddingHorizontal: wp(4),
    borderBottomWidth: 1,
    borderColor: "#00000029",
    justifyContent: "center",
  },
  listViewTitle: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    color: assets.activePrimaryDarkColor,
    fontSize: assets.fontSizes.h4,
  },
  listTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    color: assets.textDarkColor,
    fontSize: assets.fontSizes.h4,
  },
});
