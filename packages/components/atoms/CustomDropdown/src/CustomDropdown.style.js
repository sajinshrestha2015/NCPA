import { StyleSheet } from "react-native";
import { COLORS } from "@metlife-one/colors";
import { fontFamily } from "@metlife-one/assets";

export default styles = StyleSheet.create({
  DropdownStyle: {
    backgroundColor: COLORS.white,
    padding: 8,
    borderRadius: 6,
    minHeight: 64,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
  },
  BorderLine: {
    borderBottomWidth: 2,
    borderColor: COLORS.blue2,
    borderRadius: 4,
    width: "100%",
  },
  BorderLineError: {
    borderColor: COLORS.red,
  },
  placeHolder: {
    color: COLORS.darkgray,
    fontSize: 16,
  },
  focusedStyle: {
    color: COLORS.darkgray,
    fontSize: 12,
  },
  rowItemContainer: {
    borderBottomWidth: 2,
    borderBottomColor: COLORS.gray,
    marginHorizontal: 16,
  },
  rowItem: {
    paddingVertical: 20,
  },
  itemText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    color: COLORS.darkestgray,
    lineHeight: 24,
  },
  itemTextActive: {
    fontFamily: fontFamily.NotoSans.Bold,
    color: COLORS.blue2,
  },
  dropedBorder: {
    borderWidth: 2,
    borderColor: COLORS.blue2,
    borderRadius: 4,
    width: "100%",
  },
  DropdownText: {
    padding: 4,
    color: "lightgrey",
  },
  errorMessage: {
    fontFamily: fontFamily.NotoSans.Regular,
    color: COLORS.red,
    paddingTop: 8,
    fontSize: 12,
  },
});
