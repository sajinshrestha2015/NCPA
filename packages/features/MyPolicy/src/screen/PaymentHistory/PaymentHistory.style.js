import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";
import * as assets from "@metlife-one/assets";
const { height } = Dimensions.get("window");

export default styles = StyleSheet.create({
  bodyContainer: {
    height: "100%",
  },
  cardContainer: {
    padding: 10,
    backgroundColor: COLORS.white,
  },
  row: {
    display: "flex",
    flexDirection: "row",
    padding: 5,
  },
  dateContainer: {
    justifyContent: "space-between",
  },
  paid_Amount_Row: {
    flex: 1,
    justifyContent: "center",
    flexDirection: "row",
    padding: 4,
  },
  viewSectionOne: {
    flex: 0.4,
    justifyContent: "center",
    padding: 4,
  },
  viewSectionTwo: {
    flex: 0.6,
    justifyContent: "center",
    padding: 4,
  },
  payment_type_Row: {
    flex: 1,
    justifyContent: "center",
    flexDirection: "row",
    paddingLeft: 4,
  },
  dateText: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h4,
    color: COLORS.darkestgray,
    paddingLeft: 4,
  },
  statusPU: {
    borderRadius: 8,
    borderColor: COLORS.teal,
    borderWidth: 2,
    paddingHorizontal: 5,
    paddingVertical: 2,
    textAlign: "center",
    alignContent: "center",
  },
  statusP: {
    borderRadius: 8,
    borderColor: COLORS.teal,
    borderWidth: 2,
    backgroundColor: COLORS.teal,
    paddingHorizontal: 5,
    paddingVertical: 2,
    textAlign: "center",
    alignContent: "center",
  },
  statusF: {
    borderRadius: 8,
    borderColor: COLORS.berry,
    borderWidth: 2,
    backgroundColor: COLORS.berry,
    paddingHorizontal: 5,
    paddingVertical: 2,
    textAlign: "center",
    justifyContent: "center",
  },
  tealText: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.labels,
    color: COLORS.teal,
  },
  whiteText: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.labels,
    color: COLORS.white,
  },
  label: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.labels,
    color: COLORS.darkgray,
  },
  value: {
    paddingLeft: 15,
    fontFamily: assets.fontFamily.NotoSans.SemiBold,
    fontSize: assets.fontSizes.secondary,
    color: COLORS.darkestgray,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.gray,
  },
  container: {
    paddingLeft: 10,
    paddingRight: 10,
    backgroundColor: COLORS.white,
  },
});
