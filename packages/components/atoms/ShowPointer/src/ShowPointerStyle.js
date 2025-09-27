import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";
const width = 9;
export default styles = StyleSheet.create({
  triangle: {
    width: 0,
    height: 0,
    position: "absolute",
    top: -10,
    left: 40,
    borderLeftWidth: width,
    borderLeftColor: "transparent",
    borderRightWidth: width,
    borderRightColor: "transparent",
    borderBottomWidth: width,
    borderBottomColor: "#007ABC",
  },
  triangle2: {
    width: 0,
    height: 0,
    position: "absolute",
    top: -7.5,
    left: 41,
    borderLeftWidth: width - 1,
    borderLeftColor: "transparent",
    borderRightWidth: width - 1,
    borderRightColor: "transparent",
    borderBottomWidth: width - 1,
    borderBottomColor: "#fef6f7",
    // borderBottomColor: 'red',
  },
});
