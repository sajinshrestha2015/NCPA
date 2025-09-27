import { StyleSheet } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignSelf: "flex-start",
  },
  checkboxWrapper: {
    width: 24,
    height: 24,
  },
  checkboxDefault: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.white,
    width: 24,
    height: 24,
    paddingRight: 2,
    marginTop: 2,
    borderColor: COLORS.darkgray2,
    borderWidth: 2,
    borderRadius: 6,
  },
  checboxDisabled: {
    backgroundColor: COLORS.gray,
    borderColor: COLORS.mediumgray,
  },
  checkboxError: {
    borderColor: COLORS.red,
  },
  checkboxImage: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },
  checkboxPress: {
    borderColor: COLORS.blue2,
    borderWidth: 3,
  },
  errorText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.red,
    paddingTop: 2,
  },
});
