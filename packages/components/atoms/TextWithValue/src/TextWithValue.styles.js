import { StyleSheet } from "react-native";

import * as assets from "@metlife-one/assets";

const styles = StyleSheet.create({
  textContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  titleText: {
    fontSize: 12,
    fontFamily: assets.fontFamily.NotoSans.Regular,
    color: assets.darkgray,
    lineHeight: 17,
  },
  valueText: {
    fontSize: 16,
    fontFamily: assets.fontFamily.NotoSans.SemiBold,
    color: assets.darkestgray,
    lineHeight: 23,
  },
});

export default styles;
