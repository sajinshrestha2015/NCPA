import { Dimensions, StyleSheet } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  imageSection: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  imageContainer: {
    width: Dimensions.get("screen").width,
    height: 325,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    flex: 0.75,
    resizeMode: "contain",
  },
  textSection: {
    flex: 1,
  },
  textContainer: {
    flex: 1,
    justifyContent: "space-between",
    marginTop: 45,
    marginBottom: 35,
  },
  textDefault: {
    textAlign: "center",
    color: COLORS.white,
  },
  textDefaultBold: {
    textAlign: "center",
    color: COLORS.white,
    fontWeight: "bold",
  },
  textTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    lineHeight: 30,
  },
  textSubtitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    marginTop: 10,
  },
});
