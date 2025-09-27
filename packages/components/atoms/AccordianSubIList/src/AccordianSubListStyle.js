import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  styleCard: {
    paddingHorizontal: wp(4),
    // justifyContent: "space-between",
    flexDirection: "row",
    paddingTop: hp(2.5),
    backgroundColor: assets.textLightColor,
  },

  checkBox: {
    height: wp(5.3),
    width: wp(5.3),
    borderWidth: 1.5,
    borderRadius: wp(1),
    borderColor: assets.neutralDarkerColor,
    alignItems: "center",
    justifyContent: "center",
  },
  TickIcon: { height: wp(3.5), width: wp(3.5) },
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

  styleCard1: {
    // justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#00000029",
    flex: 1,
    paddingBottom: hp(2),
    // paddingLeft: wp(5),
    marginLeft: wp(4),
  },
  styleTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    flex: 1,
    color: assets.darkestgray,
  },
  styleIcon: { height: wp(5.5), width: wp(5.5) },
  wrapTxt: { flex: 4 },
  wrapBtn: { flex: 1, alignItems: "flex-end" },
});
