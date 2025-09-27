import { StyleSheet } from "react-native";
import { fontFamily, fontSizes } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors";

export default styles = StyleSheet.create({
  container: {
    backgroundColor: "#3B71F3",
    // padding: 15,
    marginVertical: 5,
    alignItems: "center",
    borderRadius: 8,
    //center text alignment
    justifyContent: "center",
    paddingStart: 20,
    paddingTop: 15,
    paddingBottom: 15,
    paddingRight: 20,
  },

  text: {
    color: COLORS.white,
    fontWeight: "bold",
    //flex: 1
    letterSpacing: 0,
    lineHeight: 19,
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: fontSizes.secondary,
    //   height:20
  },
});
