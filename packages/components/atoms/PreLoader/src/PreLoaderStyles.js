import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export const styles = StyleSheet.create({
  mainView: {
    // flex: 1,
    justifyContent: "center",
    alignItems: "center",
    // backgroundColor: "#C2C7D0",
    backgroundColor: "#00000099",
    position: "absolute",
    height: "100%",
    width: "100%",
    zIndex: 1000,
  },
  whiteView: {
    justifyContent: "center",
    alignItems: "center",
    height: wp(25),
    width: wp(25),
    borderRadius: wp(3),
    backgroundColor: "white",
  },
  dotView: {
    height: wp(2.5),
    width: wp(2.5),
    borderRadius: wp(2.5),
  },
  loaderView: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: wp(10),
  },
});
