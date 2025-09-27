import { Dimensions, StyleSheet } from "react-native";
import { COLORS } from "@metlife-one/colors/src";
import { fontFamily } from "@metlife-one/assets";

const { width, height } = Dimensions.get("screen");

export const styles = StyleSheet.create({
  container: {
    width,
    height,
    alignItems: "center",
  },
  image: {
    flex: 0.48,
    resizeMode: "cover",
    width:'100%'
  },
  textSection: {
    flex: 0.5,
    width,
    backgroundColor: COLORS.blue1,
  },
  textContainer: {
    flex: 1,
    marginTop: 45,
    paddingHorizontal: 16,
  },
  textTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    lineHeight: 30,
    color: COLORS.white,
    textAlign: "center",
    marginHorizontal:10
  },
  textSubtitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.white,
    textAlign: "center",
    marginTop: 10,
    marginHorizontal:10
  },
  footerContainer: {
    width,
    position: "absolute",
    bottom: 0,
    paddingHorizontal: 16,
    marginBottom: 35,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  indicatorContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 35,
  },
  indicatorText: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.white,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 20,
    backgroundColor: "#ffffff70",
    marginHorizontal: 2,
  },
  dotActive: {
    backgroundColor: COLORS.white,
  },
});
