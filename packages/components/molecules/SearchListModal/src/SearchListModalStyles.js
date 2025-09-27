import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  listView: {
    paddingVertical: hp(2.5),
    paddingHorizontal: wp(4),
    borderBottomWidth: 1,
    borderColor: "#00000029",
    justifyContent: "center",
  },
  listViewTitle: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    color: assets.activePrimaryDarkColor,
    fontSize: assets.fontSizes.h4,
  },
  listTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    color: assets.textDarkColor,
    fontSize: assets.fontSizes.h4,
  },
});
