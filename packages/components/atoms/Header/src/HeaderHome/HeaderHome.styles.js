import { Dimensions, StyleSheet } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

export const styles = StyleSheet.create({
  container: {
    width: Dimensions.get("screen").width,
    height: 155,
    paddingHorizontal: 16,
    paddingBottom: 17,
  },
  isLoggedInContainer: {
    height: 90,
  },
  headerContainer: {
    justifyContent: "flex-end",
    height: 90,
    paddingBottom: 12,
  },
  headerContentContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  userContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  userAvatar: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },
  userName: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: -0.16,
    color: COLORS.white,
    marginLeft: 5,
  },
  userNotification: {
    width: 20,
    height: 20,
  },
  footerContainer: {
    flex: 1,
    justifyContent: "flex-end",
  },
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
});
