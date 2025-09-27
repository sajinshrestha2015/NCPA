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
    marginBottom: 50,
  },
  title: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    lineHeight: 28,
    letterSpacing: -0.25,
    color: COLORS.darkestgray,
    textAlign: "center",
  },
  actionButtonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  actionButtonText: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.blue2,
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
  modalInfoContainer: {
    height: height - 120,
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 35,
  },
  checkboxContainer: {
    marginTop: 30,
  },
  checkboxTextContainer: {
    flex: 1,
    marginLeft: 15,
    marginTop: 2,
    marginBottom: 5,
  },
  checkboxText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
  },
  loginButtonContainer: {
    flexDirection: "row",
    marginTop: 20,
  },
  loginButton: {
    width: width - 32 - 50 - 15,
  },
  biometricButtonContainer: {
    width: 50,
    height: 50,
    borderWidth: 2,
    borderRadius: 8,
    borderColor: COLORS.blue2,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 15,
  },
  biometricButtonImage: {
    width: 50,
    height: 50,
    resizeMode: "contain",
  },
  footerContainer: {
    flexGrow: 1,
    justifyContent: "flex-end",
    marginBottom: 35,
  },
  footerTextButton: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.darkgray,
    textAlign: "center",
  },
  footerTextButtonRegister: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 15,
    lineHeight: 21,
    color: COLORS.blue2,
    textAlign: "center",
  },
  footerTextVersion: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    lineHeight: 17,
    letterSpacing: 0.24,
    color: COLORS.darkgray,
    textAlign: "center",
    marginTop: 20,
  },
});
