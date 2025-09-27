import { StyleSheet } from "react-native";
import { COLORS } from "@metlife-one/colors/src";
import { fontFamily } from "@metlife-one/assets";

export const styles = StyleSheet.create({
  containerDefault: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 30,
    paddingBottom: 20,
  },
  containerWhite: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingTop: 30,
    paddingBottom: 20,
  },
  containerFlex: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 6,
    marginBottom: 46,
  },
  textXL: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    lineHeight: 28,
    letterSpacing: -0.25,
    color: COLORS.darkestgray,
  },
  textL: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    lineHeight: 24,
    letterSpacing: 0,
    color: COLORS.darkestgray,
  },
  textLabel: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
  },
  icon: {
    width: 30,
    height: 30,
  },
  buttonContainer: {
    backgroundColor: COLORS.white,
    paddingTop: 20,
    paddingBottom: 35,
    paddingHorizontal: 16,
  },
  bottomErrorMessage: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    lineHeight: 17,
    letterSpacing: -0.24,
    color: COLORS.red,
    marginTop: 10,
  },
  textCustomContent: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 14,
    lineHeight: 19,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
  },
});
