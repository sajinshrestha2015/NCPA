import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  container: {
    backgroundColor: assets.textLightColor,
    paddingHorizontal: wp(4),
  },
  spacing: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  dateTxt: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: wp(3.5),
    color: assets.textDarkColor,
    marginLeft: wp(1),
  },
  flex: {
    marginLeft: wp(4),
    alignItems: "flex-end",
    flex: 1,
  },
  timeTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 12,
    color: assets.neutralDarkestColor,
  },
  dropIcon: { height: wp(7), width: wp(7) },
  rowAlign: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: hp(3),
  },
  line: {
    height: wp(15),
    width: wp(2),
    borderRadius: wp(2),
    marginRight: wp(3),
  },
  mlValue: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: 25,
    color: assets.textDarkColor,
  },
  ml: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 14,
    color: assets.textDarkColor,
  },
  intake: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 14,
    color: assets.textDarkColor,
  },
});
