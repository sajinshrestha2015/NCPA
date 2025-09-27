import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  reminderView: {
    paddingVertical: wp(6),
    borderBottomWidth: 1,
    borderColor: assets.neutralDarkColor,
    backgroundColor: assets.textLightColor,
    marginHorizontal: wp(4),
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  flexview: { flex: 1, marginLeft: wp(2) },
  titleTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: 16,
    color: assets.textDarkColor,
  },
  styleIcon: {
    height: wp(6),
    width: wp(6),
  },
  nextIcon: { height: wp(6), width: wp(6) },
  textWrap: {
    marginTop: hp(1),
  },
  infoTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 14,
    color: assets.textDarkColor,
  },
  reminderTimeTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: 14,
    color: assets.textDarkColor,
  },
});
