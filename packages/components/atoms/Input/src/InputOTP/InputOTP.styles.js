import { StyleSheet } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

export const styles = StyleSheet.create({
  wrapper: {
    height: 40,
  },
  errorText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.red,
    marginTop: 8,
  },
  inputBorder: {
    borderWidth: 0,
    borderRadius: 0,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.blue2,
    color: COLORS.darkestgray,
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 20,
  },
  inputBorderError: {
    borderBottomColor: COLORS.red,
  },
});
