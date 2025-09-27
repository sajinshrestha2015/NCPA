import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  boxSpace: {
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
  },
  intakeTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 14,
    color: assets.textDarkColor,
  },
  intakeNum: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: 19,
    color: assets.textDarkColor,
  },
  intakeNum1: { fontSize: 14 },
  closeIcon: { height: wp(5), width: wp(5) },
  percentTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 14,
    color: assets.textDarkColor,
    textAlign: "right",
    marginTop: hp(2),
  },
  dateSpace: {
    borderBottomWidth: 1,
    borderColor: assets.neutralDarkColor,
    paddingBottom: hp(1.5),
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    marginTop: hp(3),
  },
  datetime: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: 14,
    color: assets.textDarkColor,
  },
  totalTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: 14,
    color: assets.textDarkColor,
  },
  showView: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    marginTop: hp(2),
  },
  showTime: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 14,
    color: assets.textDarkColor,
  },
  showml: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: 14,
    color: assets.textDarkColor,
  },
  barView: {
    backgroundColor: assets.neutralColor,
    height: hp(1.5),
    borderRadius: wp(5),
    marginTop: hp(1),
  },
  barView1: {
    height: hp(1.5),
    borderRadius: wp(4),
  },
});
