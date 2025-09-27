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
  },
  space: {
    borderTopWidth: 0.8,
    borderColor: assets.gray,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: hp(2),
  },
  flex: { flex: 0.8 },
  titleTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.body,
    color: assets.textDarkColor,
  },
  row: { flexDirection: "row" },
  alarmIcon: {
    height: wp(4.5),
    width: wp(4.5),
    marginTop: hp(0.5),
    marginRight: wp(2),
  },
  timeTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.body,
    color: assets.textDarkColor,
  },
  editTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.secondary,
    color: assets.activePrimaryDarkColor,
    marginTop: hp(0.5),
  },
  labelView: { flex: 1, marginRight: wp(3) },
  main: { flex: 1, backgroundColor: assets.neutralLightColor },
  switchStyle1: {
    flex: 0.2,
    backgroundColor: assets.textLightColor,
  },
});
