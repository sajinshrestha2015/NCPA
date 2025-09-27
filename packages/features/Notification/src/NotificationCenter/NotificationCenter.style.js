import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";
import * as assets from "@metlife-one/assets";
const { height } = Dimensions.get("window");

export default styles = StyleSheet.create({
  container: {
    height: "100%",
    padding: 15,
    backgroundColor: COLORS.white,
  },
  row: {
    display: "flex",
    flexDirection: "row",
    paddingVertical: 5,
    marginEnd: 5,
  },
  titleText: {
    color: COLORS.darkestgray,
    fontSize: assets.fontSizes.h3,
    textAlign: "left",
    justifyContent: "flex-start",
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    paddingBottom: 20,
  },
  messageTitleText: {
    color: COLORS.darkestgray,
    fontSize: assets.fontSizes.body,
    textAlign: "left",
    justifyContent: "flex-start",
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    lineHeight: 20,
  },
  emptyBody: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    width: "100%",
  },
  icon: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: 118,
    height: 102,
    marginStart: 120,
    marginBottom: 10,
    marginEnd: 10,
    marginTop: 150,
  },
  emptyTitle: {
    color: COLORS.darkestgray,
    fontSize: assets.fontSizes.h3,
    textAlign: "center",
    justifyContent: "center",
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    margin: 10,
  },
  emptyDesc: {
    color: COLORS.darkestgray,
    fontSize: assets.fontSizes.secondary,
    textAlign: "center",
    justifyContent: "center",
    fontFamily: assets.fontFamily.NotoSans.Regular,
    margin: 10,
  },
  descText: {
    paddingTop: 5,
    color: COLORS.darkestgray,
    fontSize: 14,
    textAlign: "left",
    justifyContent: "flex-start",
    fontFamily: "MetLife Circular",
  },
  dateText: {
    paddingTop: 5,
    paddingBottom: 5,
    fontSize: 12,
    color: COLORS.darkgray2,
    fontFamily: assets.fontFamily.NotoSans.Regular,
  },
  redDot: {
    width: 9,
    height: 9,
    backgroundColor: COLORS.red,
    borderRadius: 180,
    marginTop: 8,
    marginEnd: 8,
  },
  padding18: {
    paddingLeft: 18,
  },
  divider: {
    marginVertical: 5,
    height: 1,
    backgroundColor: COLORS.gray,
  },
});
