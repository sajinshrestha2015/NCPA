import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  glassIcon: {
    width: wp(13),
    marginLeft: wp(3),
    height: wp(15),
    justifyContent: "center",
    alignItems: "center",
  },
  circleImg: {
    height: wp(3.5),
    width: wp(3.5),
    borderRadius: wp(3.5),
    marginTop: wp(1),
  },
});
