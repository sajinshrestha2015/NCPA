import { StyleSheet } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

export const styles = StyleSheet.create({
  buttonDefault: {
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-start",
    minWidth: 114,
    height: 50,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  buttonMedium: {
    height: 40,
    paddingVertical: 5,
  },
  buttonFullWidth: {
    width: "100%",
  },
  buttonHover: {
    backgroundColor: COLORS.darkblue,
    borderWidth: 0,
  },
  buttonHoverReverse: {
    backgroundColor: COLORS.white,
    borderWidth: 0,
  },
  buttonPrimary: {
    backgroundColor: COLORS.blue2,
  },
  buttonPrimaryReverse: {
    backgroundColor: COLORS.white,
  },
  buttonSecondary: {
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.blue2,
  },
  buttonSecondaryReverse: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  buttonLink: {
    backgroundColor: "transparent",
  },
  buttonDisabled: {
    backgroundColor: COLORS.gray,
    borderWidth: 0,
  },
  textDefault: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 14,
    flex: 1,
    textAlign: "center",
    lineHeight: 19,
  },
  textHover: {
    color: COLORS.white,
  },
  textPrimary: {
    color: COLORS.white,
  },
  textPrimaryReverse: {
    color: COLORS.blue2,
  },
  textSecondary: {
    color: COLORS.blue2,
  },
  textSecondaryReverse: {
    color: COLORS.white,
  },
  textLink: {
    color: COLORS.blue2,
  },
  textDisabled: {
    color: COLORS.darkgray,
  },
  iconContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  iconDefault: {
    width: 24,
    height: 24,
    marginRight: 4,
  },
  iconHover: {
    tintColor: COLORS.white,
  },
  iconHoverSecondary: {
    tintColor: COLORS.white,
    marginLeft: 2,
  },
  iconHoverSecondaryReverse: {
    tintColor: COLORS.blue2,
    marginLeft: 2,
  },
  iconPrimary: {
    tintColor: COLORS.white,
  },
  iconPrimaryReverse: {
    tintColor: COLORS.blue2,
  },
  iconSecondary: {
    tintColor: COLORS.blue2,
  },
  iconSecondaryReverse: {
    tintColor: COLORS.white,
  },
  iconDisabled: {
    tintColor: COLORS.darkgray,
  },
});
