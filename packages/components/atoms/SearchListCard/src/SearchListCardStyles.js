import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  listView: { paddingHorizontal: wp(4) },
  listTxt: {
    paddingVertical: hp(2.5),
    borderBottomWidth: 1,
    borderColor: "#00000029",
    justifyContent: "center",
    fontFamily: assets.fontFamily.NotoSans.Regular,
    color: assets.textDarkColor,
    fontSize: assets.fontSizes.h4,
  },
  listInnerTxt: {
    color: assets.textDarkColor,
  },
});
