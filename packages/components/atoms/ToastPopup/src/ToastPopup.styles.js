import { StyleSheet } from "react-native";

import * as assets from "@metlife-one/assets";

import { widthPercentageToDP as wp } from "react-native-responsive-screen";

export const styles = StyleSheet.create({
  toastContainer: {
    flexDirection: "row",
    padding: wp(4),
    marginHorizontal: wp(5),
    borderRadius: wp(2),
    marginTop: wp(4),
    zIndex: 1000,
  },
  closeButtonContainer: {
    // justifyContent: "center",
    alignItems: "center",
  },
  iconStyle: {
    height: wp(6),
    width: wp(6),
    // alignSelf: "center",
  },
  textStyle: {
    fontSize: 15,
    fontFamily: assets?.fontFamily?.NotoSans?.Regular,
    lineHeight: 19,
    color: assets?.textDarkColor,
    fontWeight: 0,
    fontWeight: "normal",
  },
});
