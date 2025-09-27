import { Dimensions, StyleSheet } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

export const styles = StyleSheet.create({
  container: {
    width: Dimensions.get("screen").width,
    height: 172,
    paddingHorizontal: 16,
    paddingBottom: 19,
  },
  container2line: {
    height: 197.5,
    paddingBottom: 17,
  },
  headerContainer: {
    justifyContent: "flex-end",
    height: 90,
    paddingBottom: 14,
  },
  headerContentContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  icon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },
  iconLeft: {
    position: "absolute",
    left: 0,
    paddingRight: 10,
    paddingVertical: 10,
  },
  iconRight: {
    position: "absolute",
    right: 0,
    paddingLeft: 10,
    paddingVertical: 10,
  },
  step: {
    fontFamily: fontFamily.NotoSans.SemiBold,
    fontSize: 12,
    lineHeight: 17,
    letterSpacing: 0.24,
    color: COLORS.white,
    marginTop: 10,
  },
  title: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    lineHeight: 28,
    letterSpacing: -0.25,
    color: COLORS.white,
    marginTop: 10,
  },
});
