import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";
export default styles = StyleSheet.create({
  container: {
    paddingVertical: hp(2.5),
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  titleTxt: {
    marginLeft: wp(4),
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
  },
  styleIcon: { width: wp(20), height: wp(10) },
  radioButton: {
    height: wp(5.3),
    width: wp(5.3),
    borderRadius: wp(5.3),
    borderWidth: 1.8,
    borderColor: assets.textLighterColor,
    justifyContent: "center",
    alignItems: "center",
  },
  radioButton1: {
    height: wp(2.6),
    width: wp(2.6),
    borderRadius: wp(2.6),
    backgroundColor: "black",
  },
});
