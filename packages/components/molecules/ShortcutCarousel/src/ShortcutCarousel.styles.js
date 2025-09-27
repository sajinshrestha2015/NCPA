import { StyleSheet } from "react-native";
import { COLORS } from "@metlife-one/colors/src";

export const styles = StyleSheet.create({
  container: {
    paddingBottom: 0,
  },
  containerWithScroll: {
    paddingBottom: 30,
  },
  dotContainer: {
    width: "100%",
    position: "absolute",
    flexDirection: "row",
    justifyContent: "center",
    bottom: 0,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 20,
    backgroundColor: COLORS.gray,
    marginHorizontal: 2,
  },
  dotActive: {
    backgroundColor: COLORS.mediumgray,
  },
});
