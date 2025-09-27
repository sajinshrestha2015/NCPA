import { StyleSheet } from "react-native";
import { COLORS } from "@metlife-one/colors";
import { fontFamily } from "@metlife-one/assets";

export const style = StyleSheet.create({
  cardContainer: {
    minHeight: 130,
    borderRadius: 8,
    backgroundColor: COLORS.white,
    paddingVertical: 15,
    paddingLeft: 15,
    paddingRight: 15,
    borderRadius: 8,
    flexDirection: "row",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowColor: COLORS.darkgray,
    elevation: 3,
  },
  contentContainer: {
    flex: 1,
    justifyContent: "space-between",
  },
  mainIconWrapper: {
    flex: 1 / 5,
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
  },
  iconStyle: {
    height: 32,
    width: 32,
  },
  eligibleContainer: {
    flexDirection: "row",
    marginTop: 15,
  },
  lockStyle: {
    height: 18.5,
    width: 18.5,
    backgroundColor: COLORS.darkestgray,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  lockIcon: {
    height: 11,
    width: 8,
    resizeMode: "contain",
  },
  marginBottom: {
    marginBottom: 5,
  },
  footerText: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 14,
    color: COLORS.blue2,
  },
  imgView: { marginLeft: 53 },
  styleImage: { width: 130, minHeight: 130 },
});
