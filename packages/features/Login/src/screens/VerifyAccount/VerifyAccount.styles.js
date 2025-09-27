import { Dimensions, StyleSheet } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

const { width, height } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    width,
    height: height - 120,
    paddingHorizontal: 16,
  },
  textContainer: {
    marginTop: 100,
    marginBottom: 20,
  },
  title: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    lineHeight: 28,
    letterSpacing: -0.25,
    color: COLORS.darkestgray,
    textAlign: "center",
  },
  subtitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
    textAlign: "center",
    marginTop: 10,
  },
  footerContainer: {
    flex: 1,
    justifyContent: "flex-end",
    marginBottom: 35,
  },
  modalContentContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 35,
  },
  modalTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    lineHeight: 24,
    color: COLORS.darkestgray,
    marginBottom: 20,
  },
  modalSubtitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
    marginBottom: 30,
  },
  notificationContainer: {
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    backgroundColor: COLORS.lightgray,
  },
  notificationText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 14,
    lineHeight: 19,
    color: COLORS.darkestgray,
  },
  notificationTextLink: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 14,
    lineHeight: 19,
    color: COLORS.blue2,
  },
  timerText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
  },
  resendVerificationText: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 16,
    letterSpacing: -0.16,
    color: COLORS.blue2,
  },
  resendVerificationTextDisabled: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 16,
    letterSpacing: -0.16,
    color: COLORS.darkgray,
  },
});
