import { Dimensions, StyleSheet } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

const { width, height } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    width,
    minHeight: 200,
    maxHeight: height - 55,
    paddingTop: 30,
    paddingBottom: 35,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: COLORS.white,
  },
  headerContainer: {
    height: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
    tintColor: COLORS.darkestgray,
  },
  iconLeft: {
    position: "absolute",
    left: 16,
  },
  iconRight: {
    position: "absolute",
    right: 16,
  },
  modalTitle: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 14,
    color: COLORS.darkestgray,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.gray,
    marginTop: 15,
  },
  errorContainer: {
    paddingHorizontal: 16,
    marginTop: 20,
  },
  errorTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    lineHeight: 28,
    letterSpacing: -0.25,
    color: COLORS.darkestgray,
    marginBottom: 10,
  },
  errorSubtitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    color: COLORS.darkestgray,
  },
});
