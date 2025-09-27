import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: assets.white,
  },
  container: {
    flex: 1,
  },
  btnWrap: {
    paddingHorizontal: wp(4),
    backgroundColor: assets.textLightColor,
    paddingTop: hp(1),
  },
});
