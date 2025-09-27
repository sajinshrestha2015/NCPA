import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  card: {
    paddingHorizontal: wp(4),
    backgroundColor: assets.textLightColor,
    borderBottomWidth: 1,
    borderColor: assets.gray,
    paddingVertical: hp(2),
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
  },
  txtView: { width: wp(75) },
  titleTxt: {
    color: assets.activePrimaryDarkColor,
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.h4,
  },
  cardIcon: {
    tintColor: assets.activePrimaryDarkColor,
    height: wp(5),
    width: wp(5),
  },
  content:{
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h2,
    textAlign: "left",
    color: assets.black
  }
});
