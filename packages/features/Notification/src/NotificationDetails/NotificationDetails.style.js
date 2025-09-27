import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";
import * as assets from "@metlife-one/assets";
const { height } = Dimensions.get("window");

export default styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: COLORS.white,
  },
  row: {
    display: "flex",
    flexDirection: "row",
    paddingVertical: 5,
  },
  title: {
    color: COLORS.darkestgray,
    fontSize: assets.fontSizes.h2,
    textAlign: "left",
    justifyContent: "flex-start",
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    lineHeight: 28,
    paddingBottom: 5,
  },
  message: {
    color: COLORS.darkestgray,
    fontSize: assets.fontSizes.body,
    textAlign: "left",
    justifyContent: "flex-start",
    fontFamily: assets.fontFamily.NotoSans.Regular,
    lineHeight: 23,
    paddingBottom: 15,
  },
  subTitle: {
    color: COLORS.darkestgray,
    fontSize: assets.fontSizes.h3,
    textAlign: "left",
    justifyContent: "flex-start",
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    paddingTop: 5,
  },
  label: {
    flex: 1,
    color: COLORS.darkgray,
    fontSize: assets.fontSizes.labels,
    textAlign: "left",
    justifyContent: "flex-start",
    fontFamily: assets.fontFamily.NotoSans.Regular,
    lineHeight: 23,
  },
  value: {
    flex: 2,
    color: COLORS.darkestgray,
    fontSize: assets.fontSizes.value,
    textAlign: "left",
    justifyContent: "flex-start",
    fontFamily: assets.fontFamily.NotoSans.SemiBold,
    lineHeight: 23,
  },
  divider: {
    marginVertical: 5,
    height: 1,
    backgroundColor: COLORS.gray,
  },
  buttonContainer: {},
});
