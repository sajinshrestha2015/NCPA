import { Dimensions, StyleSheet } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  imageContainer: {
    width,
    height: 435,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    flex: 1,
    resizeMode: "contain",
  },
  blueContainer: {
    width,
    height: 223,
    paddingHorizontal: 16,
    backgroundColor: COLORS.blue1,
  },
  blueContainerTitleText: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    lineHeight: 28,
    letterSpacing: -0.25,
    color: COLORS.white,
    textAlign: "center",
    marginTop: 40,
    marginBottom: 10,
  },
  blueContainerSubtitleText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.white,
    textAlign: "center",
  },
  blackContainer: {
    flex: 1,
    width,
    height: 62,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.darkestgray,
  },
  blackContainerText: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 14,
    lineHeight: 19,
    color: COLORS.white,
    paddingHorizontal: 16,
  },
  iconLockContainer: {
    width: 18,
    height: 18,
    borderRadius: 4,
    marginRight: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.white,
  },
  iconLock: {
    width: 15,
    height: 15,
    tintColor: COLORS.blue2,
  },
  whiteContainer: {
    backgroundColor: COLORS.white,
  },
  carouselTitleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 10,
  },
  carouselTitleText: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    lineHeight: 24,
    color: COLORS.darkestgray,
    marginTop: 30,
  },
  carouselTitleLink: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 14,
    lineHeight: 19,
    color: COLORS.blue2,
  },
  carouselSubtitleText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 22,
    color: COLORS.darkestgray,
  },
  buttonContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 40,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
});
