import { StyleSheet } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

export const styles = StyleSheet.create({
  container: {
    justifyContent: "flex-end",
    height: 64,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.blue2,
    backgroundColor: COLORS.white,
  },
  containerError: {
    borderBottomColor: COLORS.red,
  },
  containerDisabled: {
    backgroundColor: COLORS.lightgray,
    borderBottomColor: COLORS.darkgray,
  },
  wrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingRight: 12,
    height: 40,
  },
  labelDefault: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.darkgray,
    position: "absolute",
    top: "42%",
    paddingHorizontal: 12,
  },
  labelScaled: {
    fontSize: 12,
    top: "5%",
  },
  input: {
    flex: 1,
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.darkestgray,
    paddingHorizontal: 12,
    paddingBottom: 10,
  },
  icon: {
    marginTop: 5,
    width: 24,
    height: 24,
  },
  iconDisabled: {
    tintColor: COLORS.darkgray,
  },
  errorText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.red,
    marginTop: 8,
  },
  descriptionText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.darkgray,
    marginTop: 10,
  },
  optionText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
  },
  optionTextSelected: {
    fontFamily: fontFamily.NotoSans.Bold,
    color: COLORS.blue2,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.gray,
    marginVertical: 20,
  },
});
