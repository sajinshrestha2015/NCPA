import { StyleSheet } from "react-native";
import { COLORS } from "@metlife-one/colors";
import { fontFamily, red } from "@metlife-one/assets";

export const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: 8,
    backgroundColor: COLORS.white,
    borderRadius: 8,
    flexDirection: "column",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowColor: COLORS.darkgray,
    elevation: 3,
    display: "flex",
    overflow: "hidden",
    maxWidth: 343,
  },
  contentContainer: {
    justifyContent: "space-between",
    flexDirection: "row",
    paddingBottom: 15,
    paddingTop: 13,
    paddingLeft: 15,
    paddingRight: 15,
  },
  mainIconWrapper: {
    alignItems: "flex-end",
  },
  cardTitleStyle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    lineHeight: 24,
    color: COLORS.darkestgray,
  },
  descriptionStyle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 14,
    color: COLORS.darkestgray,
    flexWrap: "wrap",
    maxWidth: 268,
    letterSpacing: 0,
    lineHeight: 19,
    flexGrow: 1,
  },
  iconStyle: {
    height: 30,
    width: 30,
  },
  eligibleContainer: {
    flexDirection: "row",
    marginTop: 15,
  },
  marginBottom: {
    marginBottom: 5,
  },
  footerText: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 14,
    color: COLORS.blue2,
  },
  image: {
    resizeMode: "cover",
  },
  linearGradient: {
    height: 7,
  },
});
