import { StyleSheet } from "react-native";
import { COLORS } from "@metlife-one/colors/src";
import { fontFamily } from "@metlife-one/assets";

export const styles = StyleSheet.create({
  divider: {
    height: 1,
    width: "100%",
    backgroundColor: COLORS.gray,
    marginVertical: 10,
  },
  cardContainer: {
    paddingHorizontal: 16,
    paddingVertical: 30,
    backgroundColor: COLORS.white,
  },
  textContainer: {
    paddingHorizontal: 16,
    marginTop: 24,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 30,
    backgroundColor: COLORS.white,
  },
  textTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    lineHeight: 28,
    color: COLORS.darkestgray,
  },
  textSubtitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.darkestgray,
  },
});
