import { StyleSheet } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

export const styles = StyleSheet.create({
  mainContainer: {
    alignItems: "center",
  },
  container: {
    width: 60,
    height: 60,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
    borderWidth: 1,
    borderColor: COLORS.gray,
  },
  containerPress: {
    backgroundColor: COLORS.selected,
    borderWidth: 2,
    borderColor: COLORS.blue2,
  },
  image: {
    width: 32,
    height: 32,
  },
  textContainer: {
    width: 72,
  },
  text: {
    borderWidth: 1,
    borderColor: "transparent",
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    lineHeight: 15,
    color: COLORS.darkestgray,
    textAlign: "center",
    marginTop: 5,
  },
});
