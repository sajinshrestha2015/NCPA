import { StyleSheet } from "react-native";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import { COLORS } from "@metlife-one/colors";
import * as assets from "@metlife-one/assets";
import { fontFamily } from "@metlife-one/assets";

export const styles = StyleSheet.create({
  buttonStyle: {
    minWidth: wp(43),
  },
  headerStyle: {
    color: COLORS.darkestgray,
    fontSize: assets.fontSizes.h3,
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    padding: 16,
  },
  textStyle: {
    color: COLORS.darkestgray,
    fontSize: assets.fontSizes.secondary,
    fontFamily: assets.fontFamily.NotoSans.Regular,
  },
  logoutButtonStyle: {
    width: "90%",
    alignSelf: "center",
  },
  logoutButtonSpaceAboveStyle: {
    height: "4%",
  },
  componentStyle: {
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  icon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },
  buttonContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 14,
    lineHeight: 19,
    marginBottom: 15,
  },
  dividerStyle: {
    height: 2,
    marginHorizontal: 16,
    backgroundColor: COLORS.gray,
  },
  versionTextStyle: {
    color: COLORS.darkgray,
    fontSize: assets.fontSizes.labels,
    fontFamily: assets.fontFamily.NotoSans.Regular,
    marginTop: 20,
    alignSelf: "center",
  },
  containerStyle: {
    ackgroundColor: COLORS.whitegray,
    flex: 1,
  },
  profileTextTitleStyle: {
    color: COLORS.darkgray,
    fontSize: assets.fontSizes.labels,
    fontFamily: assets.fontFamily.NotoSans.Regular,
  },
  profileTextStyle: {
    color: COLORS.darkestgray,
    fontSize: assets.fontSizes.h4,
    fontFamily: assets.fontFamily.NotoSans.SemiBold,
    marginStart: 20,
    textTransform: "capitalize",
    flex: 1,
  },
  linkTextStyle: {
    color: COLORS.blue2,
    fontSize: assets.fontSizes.secondary,
    fontFamily: assets.fontFamily.NotoSans.Bold,
  },
  supportCardStyle: {
    backgroundColor: COLORS.white,
    padding: 16,
    margin: 16,
    flexDirection: "row",
    borderRadius: 5,
    shadowColor: "#0000001A",
    shadowOffset: { width: 0.5, height: 1 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 1,
  },
  rowComponentStyle: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    paddingHorizontal: 16,
  },
  customRowWidth: {
    width: "23%",
  },
});
