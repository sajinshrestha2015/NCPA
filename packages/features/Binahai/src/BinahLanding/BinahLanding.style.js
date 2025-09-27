import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";
import * as assets from "@metlife-one/assets";
const { height } = Dimensions.get("window");

export default styles = StyleSheet.create({
  container: {
    // height: Dimensions.get("screen").height,
    // height: "100%",
    flex: 1,
    padding: 0,
    backgroundColor: assets.blue1,
    alignItems: "center",
    width: Dimensions.get("screen").width,
  },
  messageOneA: {
    marginLeft: 16,
    marginRight: 16,
    marginTop: 25,
    textAlign: "center",
    color: assets.white,
    fontSize: 25,
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
  },
  messageOneB: {
    marginLeft: 16,
    marginRight: 16,
    marginTop: 20,
    marginBottom: 25,
    textAlign: "center",
    color: assets.white,
    fontSize: 16,
    fontFamily: assets.fontFamily.NotoSans.Regular,
  },
  availabilityContainer: {
    width: Dimensions.get("screen").width,
    height: 62,
    backgroundColor: COLORS.darkestgray,
    justifyContent: "center",
    alignItems: "center",
  },
  availabilityWrapper: {
    display: "flex",
    flexDirection: "row",
    paddingHorizontal: 25,
  },
  availabilityText: {
    color: COLORS.white,
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.cta,
    lineHeight: 19,
    paddingLeft: 10,
  },
  bodyContainer: {
    backgroundColor: COLORS.whitegray,
  },
  eligibleRow: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 25,
    paddingTop: 30,
  },
  eligibleText: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h3,
    color: COLORS.darkestgray,
    paddingBottom: 10,
  },
  hyperlinkText: {
    color: COLORS.blue2,
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.secondary,
    lineHeight: 19,
    textAlign: "right",
  },
  eligibleDesc: {
    color: COLORS.darkestgray,
    fontSize: assets.fontSizes.h4,
    fontFamily: assets.fontFamily.NotoSans.Regular,
    lineHeight: 22,
    paddingHorizontal: 25,
    paddingBottom: 20,
  },
  N0ButtonContainer: {
    // marginTop: 30,
    height: 102,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    backgroundColor: COLORS.white,
  },
  buttonN0: {
    height: 50,
    width: 167,
    marginTop: 21,
  },
  N1ButtonContainer: {
    marginTop: 30,
    height: 102,
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    backgroundColor: COLORS.white,
  },
  buttonN1: {
    height: 50,
    width: 343,
    marginTop: 21,
  },
});
