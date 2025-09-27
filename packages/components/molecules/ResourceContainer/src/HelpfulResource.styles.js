import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";
import { fontFamily, fontSizes } from "@metlife-one/assets";
const { height } = Dimensions.get("window");

export default styles = StyleSheet.create({
  carouselTitle: {
    color: COLORS.darkestgray,
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: fontSizes.h3,
    lineHeight: 24,
    letterSpacing: 0,
    marginBottom: 10,
  },
  titleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    paddingLeft: 16,
  },
  button: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: fontSizes.secondary,
    color: COLORS.blue2,
    lineHeight: 19,
    letterSpacing: 0,
    paddingRight: 16,
  },
});
