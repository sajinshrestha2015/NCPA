import { StyleSheet } from "react-native";
import { COLORS } from "@metlife-one/colors/src";
import { fontFamily } from "@metlife-one/assets";

export const styles = StyleSheet.create({
  shadow: {
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowColor: COLORS.darkgray,
    elevation: 3,
  },
  container: {
    flexDirection: "row",
  },
  gradientContainer: {
    width: 8,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
  contentContainer: {
    flex: 1,
    paddingVertical: 20,
    paddingHorizontal: 15,
    backgroundColor: COLORS.white,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderColor: "transparent",
  },
  contentContainerChecked: {
    backgroundColor: COLORS.selected,
    borderColor: COLORS.blue2,
  },
  checkboxSectionContainer: {
    flex: 1,
    marginLeft: 15,
    marginBottom: 5,
  },
  title: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
  },
  description: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 14,
    lineHeight: 19,
    color: COLORS.darkestgray,
    marginTop: 5,
  },
  ctaButton: {
    marginVertical: 10,
    alignSelf: "flex-start",
  },
  ctaButtonText: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 14,
    lineHeight: 24,
    color: COLORS.blue2,
  },
});
