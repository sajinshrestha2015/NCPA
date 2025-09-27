import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";
import * as assets from "@metlife-one/assets";
const { height } = Dimensions.get("window");

export default styles = StyleSheet.create({
  container: { paddingHorizontal: 16 },
  contentTitleText: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h3,
    color: COLORS.darkestgray,
    lineHeight: 24,
    textAlign: "left",
    marginTop: 10,
  },
  contentDescText: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    lineHeight: 23,
    color: COLORS.darkestgray,
    marginTop: 15,
    marginBottom: 10,
    textAlign: "left",
  },
  row: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
  },
  button: {
    marginTop: 15,
  },
  expireSoonButton: {
    width: 164,
  },
});
