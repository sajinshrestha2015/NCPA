import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  searchView: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: wp(4),
  },
  inputView: { width: wp(78) },
  searchIcon: {
    height: wp(5),
    width: wp(5),
    marginLeft: wp(5),
    tintColor: assets.activePrimaryDarkColor,
  },
});
