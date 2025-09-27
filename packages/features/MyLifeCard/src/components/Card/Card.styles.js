import { StyleSheet } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

export const styles = StyleSheet.create({
  shadow: {
    shadowColor: COLORS.darkgray,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 4,
  },
  container: {
    width: 328,
    borderRadius: 8,
    marginHorizontal: 8,
  },
  imageContainer: {
    width: 328,
    height: 137,
    borderTopRightRadius: 8,
    borderTopLeftRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 328,
    height: 137,
    borderTopRightRadius: 8,
    borderTopLeftRadius: 8,
    resizeMode: "cover",
  },
  linearGradient: {
    height: 7,
  },
  bottomContainer: {
    paddingHorizontal: 15,
    paddingBottom: 15,
    backgroundColor: COLORS.white,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    flexGrow: 1,
    justifyContent: "space-between",
  },
  contentContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 13,
  },
  titleText: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    lineHeight: 24,
    color: COLORS.darkestgray,
  },
  subtitleText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 14,
    lineHeight: 19,
    color: COLORS.darkestgray,
    marginTop: 5,
    marginBottom: 10,
    marginRight: 5,
  },
  icon: {
    width: 30,
    height: 30,
  },
  button: {
    alignSelf: "flex-start",
  },
  buttonText: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 14,
    lineHeight: 24,
    color: COLORS.blue2,
  },
});
