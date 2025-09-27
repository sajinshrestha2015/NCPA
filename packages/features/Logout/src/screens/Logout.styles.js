import { StyleSheet } from "react-native";
import { COLORS } from "@metlife-one/colors/src";
import { fontFamily } from "@metlife-one/assets";

export const styles = StyleSheet.create({
  modalLogoutContainer: {
    paddingHorizontal: 16,
    marginTop: 20,
    marginBottom: 12,
  },
  modalLogoutTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    lineHeight: 28,
    letterSpacing: -0.25,
    color: COLORS.darkestgray,
  },
  modalLogoutSubtitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
    marginTop: 10,
    marginBottom: 30,
  },
  modalLogoutButtonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
