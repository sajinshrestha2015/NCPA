import { Dimensions, StyleSheet } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

const { width, height } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    width,
    height,
    alignItems: "center",
  },
  image: {
    flex: 1,
    width,
    resizeMode: "cover",
  },
  bottomContainer: {
    flex: 1,
    width,
    backgroundColor: COLORS.blue1,
  },
  contentContainer: {
    height: "100%",
    paddingHorizontal: 16,
    paddingTop: 40,
    paddingBottom: 30,
    alignItems: "center",
    justifyContent: "space-between",
  },
  textTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    lineHeight: 28,
    letterSpacing: -0.25,
    color: COLORS.white,
    textAlign: "center",
  },
  textSubtitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.white,
    textAlign: "center",
    marginTop: 10,
  },
});
