import { StyleSheet } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

export const styles = StyleSheet.create({
  input: {
    textAlignVertical: "top",
    backgroundColor: COLORS.white,
    borderColor: COLORS.blue2,
    borderRadius: 8,
    borderWidth: 2,
    padding: 16,
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.darkestgray,
  },
  inputError: {
    borderColor: COLORS.red,
  },
  text: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    color: COLORS.darkgray,
    marginTop: 5,
  },
  textError: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    color: COLORS.red,
    marginTop: 5,
  },
});
