import { StyleSheet } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

export const styles = StyleSheet.create({
  shadow: {
    shadowColor: COLORS.darkgray,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  container: {
    height: 213,
    flexDirection: "row",
    borderRadius: 8,
  },
  black: {
    backgroundColor: COLORS.black,
    width: "65%",
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
    justifyContent: "space-between",
  },
  lightBlue: {
    backgroundColor: COLORS.blue1,
    width: "10%",
  },
  lightGreen: {
    backgroundColor: COLORS.dot3,
    width: "20%",
  },
  blue: {
    backgroundColor: COLORS.dot2,
    width: "5%",
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  textTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    lineHeight: 20,
    color: COLORS.white,
    marginBottom: 16,
  },
  textName: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: -0.16,
    color: COLORS.white,
  },
  textDetails: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 14,
    lineHeight: 19,
    color: COLORS.white,
  },
  textValidity: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    lineHeight: 17,
    letterSpacing: 0.24,
    color: COLORS.white,
  },
  textFooter: {
    fontFamily: fontFamily.MetLifeCircular.Normal,
    fontSize: 12,
    lineHeight: 14,
    color: COLORS.white,
    marginTop: 8,
  },
  logo: {
    width: 120,
    height: 26,
    resizeMode: "contain",
  },
});
