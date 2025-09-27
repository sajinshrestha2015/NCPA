import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";
import * as assets from "@metlife-one/assets";
const { height } = Dimensions.get("window");

export default styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    padding: 20,
    // padding: 10,
    // height: "100%",
  },
  bottomLine: {
    borderBottomColor: COLORS.gray,
    borderBottomWidth: 1,
  },
  topLine: {
    borderTopColor: COLORS.gray,
    borderTopWidth: 1,
  },
  dataRow: {
    flex: 1,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 10,
    paddingBottom: 10,
  },
  iconRow: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  numOfPolicies: {
    paddingTop: 10,
    fontSize: 19,
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    color: COLORS.darkestgray,
  },
  infoContainer: {
    padding: 10,
  },
  title: {
    fontSize: assets.fontSizes.h3,
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    color: COLORS.darkestgray,
    marginTop: 15,
    paddingBottom: 5,
  },
  label: {
    fontSize: assets.fontSizes.labels,
    color: COLORS.darkgray2,
    fontFamily: assets.fontFamily.NotoSans.Regular,
    flex: 1,
    paddingTop: 5,
    marginEnd: 5,
    paddingEnd: 10,
    flex: 0.4,
    paddingTop: 5,
    marginEnd: 1,
    paddingEnd: 1,
  },
  label1: {
    fontSize: assets.fontSizes.labels,
    color: COLORS.darkgray2,
    fontFamily: assets.fontFamily.NotoSans.Regular,
    flex: 0.6,
    paddingTop: 5,
    marginEnd: 10,
    paddingEnd: 24,
  },
  labelforaddCoverage: {
    fontSize: assets.fontSizes.labels,
    color: COLORS.darkgray2,
    fontFamily: assets.fontFamily.NotoSans.Regular,
    flex: 0.2,
    paddingTop: 5,
    paddingEnd: 12,
  },
  value: {
    fontSize: assets.fontSizes.body,
    color: COLORS.darkestgray,
    fontFamily: assets.fontFamily.NotoSans.SemiBold,
    flex: 1.3,
  },
  valueforaddcoverage: {
    fontSize: assets.fontSizes.body,
    color: COLORS.darkestgray,
    fontFamily: assets.fontFamily.NotoSans.SemiBold,
    flex: 0.2,
    paddingEnd: 40,
  },
  value2: {
    fontSize: assets.fontSizes.body,
    color: COLORS.darkestgray,
    fontFamily: assets.fontFamily.NotoSans.SemiBold,
    flex: 2,
  },
  link: {
    fontSize: assets.fontSizes.secondary,
    fontFamily: assets.fontFamily.NotoSans.Bold,
    color: COLORS.blue2,
    flex: 1,
    paddingTop: 5,
    textAlign: "right",
  },
  column: {
    width: 150,
    marginStart: 14,
    paddingStart: 5,
    flex: 0.8,
  },
});
