import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  card: {
    paddingLeft: wp(4),
    paddingRight: wp(6),
    paddingVertical: wp(4.5),
    borderRadius: wp(3),
    backgroundColor: assets.textLightColor,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.17,
    shadowRadius: 2.54,
    elevation: 3,
    marginBottom: hp(2),
    zIndex: 0,
  },
  space: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  medicineTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: 14,
    color: assets.textDarkColor,
  },
  doseTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.labels,
    color: assets.textDarkColor,
    marginTop: hp(1),
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
    marginTop: hp(1),
  },
  alarmIcon: { height: wp(4), width: wp(4) },
  reminderTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.labels,
    color: assets.neutralDarkestColor,
    marginLeft: wp(2),
  },
  addIcon: { height: wp(6), width: wp(6) },
});
