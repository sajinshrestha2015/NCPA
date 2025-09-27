import { Dimensions, StyleSheet } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

export const styles = StyleSheet.create({
  gradientContainer: {
    position: "absolute",
    zIndex: 1,
    height: 108,
    width: Dimensions.get("screen").width,
  },
  container: {
    justifyContent: "flex-end",
    height: 90,
    width: Dimensions.get("screen").width,
    paddingHorizontal: 16,
    paddingBottom: 14,
  },
  contentContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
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
  iconInverted: {
    tintColor: COLORS.darkestgray,
  },
  title: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 14,
    color: COLORS.white,
    textAlign: "center",
  },
  titleInverted: {
    color: COLORS.darkestgray,
  },
});
