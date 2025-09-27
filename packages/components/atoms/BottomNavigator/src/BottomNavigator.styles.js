import { StyleSheet } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

export const styles = StyleSheet.create({
  tabBarStyle: {
    height: 90,
    backgroundColor: "#F6F6F6",
    paddingTop: 2,
    paddingBottom: 8,
  },
  tabBarItemStyle: {
    height: 55,
  },
  icon: {
    width: 26,
    height: 26,
    tintColor: COLORS.darkgray,
  },
  iconFocused: {
    tintColor: COLORS.blue2,
  },
  text: {
    fontFamily: fontFamily.MetLifeCircular.Normal,
    fontSize: 10,
    lineHeight: 14,
    color: COLORS.darkgray,
  },
  textFocused: {
    color: COLORS.blue2,
  },
});
