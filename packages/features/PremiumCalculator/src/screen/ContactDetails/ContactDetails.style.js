import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";
import * as assets from "@metlife-one/assets";
const { height } = Dimensions.get("window");

export default styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: COLORS.white,
    flex: 1,
  },
  row: {
    display: "flex",
    flexDirection: "row",
    paddingVertical: 5,
  },
  topLine: {
    borderTopColor: COLORS.gray,
    borderTopWidth: 1,
    marginBottom: 5,
  },
  flex1: {
    flex: 1,
  },
  flex2: {
    flex: 2,
  },
  text1: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.labels,
    color: COLORS.darkestgray,
  },
  text2: {
    fontFamily: assets.fontFamily.MetLifeCircular.Medium,
    fontSize: assets.fontSizes.h2,
    color: COLORS.darkestgray,
    paddingBottom: 10,
  },
  text3: {
    fontFamily: assets.fontFamily.NotoSans.SemiBold,
    fontSize: assets.fontSizes.body,
    color: COLORS.darkestgray,
  },
  text4: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.labels,
    color: COLORS.darkgray,
  },
  text5: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h3,
    color: COLORS.darkestgray,
    paddingBottom: 5,
  },
  selectedPlan: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.body,
    color: COLORS.darkestgray,
  },
  planText: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h2,
    color: COLORS.darkestgray,
  },
  hypertext: {
    color: assets.activePrimaryDarkColor,
    fontSize: assets.fontSizes.h4,
    fontFamily: assets.fontFamily.NotoSans.Bold,
  },
  normalText: {
    color: assets.textDarkColor,
    fontSize: assets.fontSizes.h4,
    fontFamily: assets.fontFamily.NotoSans.Regular,
  },
  detailsContainer: {
    backgroundColor: COLORS.white,
    padding: 20,
  },
  packageContainer: {
    padding: 20,
  },
  buttonContainer: {
    marginBottom: 20,
    marginTop: 30,
    justifyContent: "flex-end",
  },
  packageCardContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    shadowColor: "#0000001A",
    shadowOpacity: 2,
    margin: 5,
    padding: 15,
  },
  icon: {
    width: 30,
    height: 30,
  },
  titleRow: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  titleText: {
    color: COLORS.darkestgray,
    fontSize: assets.fontSizes.h3,
    textAlign: "left",
    justifyContent: "flex-start",
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    letterSpacing: 0,
    lineHeight: 24,
  },
  subTitle: {
    marginTop: 10,
    color: COLORS.darkestgray,
    fontSize: assets.fontSizes.secondary,
    textAlign: "left",
    justifyContent: "flex-start",
    fontFamily: assets.fontFamily.NotoSans.Regular,
    marginBottom: 10,
  },
  titleIcon: {
    width: 32,
    height: 32,
  },
  descText: {
    paddingTop: 5,
    color: COLORS.darkestgray,
    fontSize: assets.fontSizes.secondary,
    textAlign: "left",
    justifyContent: "flex-start",
    fontFamily: assets.fontFamily.NotoSans.Regular,
    lineHeight: 19,
    letterSpacing: 0,
  },
  remarkText: {
    color: COLORS.darkgray,
    fontSize: 12,
    fontFamily: "Noto Sans",
    textAlign: "left",
    paddingTop: 5,
  },
  packageCardContainer: {
    padding: 10,
  },
  inputPadding: {
    paddingTop: 15,
  },
});
