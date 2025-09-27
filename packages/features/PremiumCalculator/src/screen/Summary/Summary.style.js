import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";
import * as assets from "@metlife-one/assets";
const { height } = Dimensions.get("window");

export default styles = StyleSheet.create({
  container: {
    height: "100%",
  },
  premiumContainer: {
    padding: 20,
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
    color: COLORS.blue2,
    fontSize: 16,
    fontFamily: "Noto Sans",
    fontWeight: "bold",
    marginTop: 10,
  },
  normalText: {
    color: COLORS.darkestgray,
    fontSize: 16,
    fontFamily: "Noto Sans",
  },
  detailsContainer: {
    backgroundColor: COLORS.white,
    padding: 20,
  },
  packageContainer: {
    padding: 20,
  },
  buttonContainer: {
    padding: 20,
  },
  packageCardContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    shadowColor: "#0000001A",
    shadowOpacity: 2,
    margin: 5,
    padding: 15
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
    fontSize: assets.fontSizes.body,
    textAlign: "left",
    justifyContent: "flex-start",
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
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
    paddingTop: 10,
    color: COLORS.darkestgray,
    fontSize: 14,
    textAlign: "left",
    justifyContent: "flex-start",
    fontFamily: "MetLife Circular",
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
});
