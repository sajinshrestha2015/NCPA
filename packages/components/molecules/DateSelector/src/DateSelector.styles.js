import { StyleSheet } from "react-native";
import * as assets from "@metlife-one/assets";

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
  },
  focusedStyle: {
    color: assets.neutralDarkestColor,
    fontSize: 12,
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
    lineHeight: 24,
    marginTop: 10,
    fontFamily: assets?.fontFamily?.NotoSans.Regular,
    color: assets.darkestgray,
    textTransform: "capitalize",
  },
  error: {
    color: "#DB0A5B",
    paddingTop: 2,
    fontSize: 12,
  },
  icon: {
    height: 26,
    width: 26,
  },
});
