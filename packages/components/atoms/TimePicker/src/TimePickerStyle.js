import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  modalView: {
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.1)",
    flex: 1,
  },
  whiteView: {
    backgroundColor: "white",
    paddingTop: hp(2),
    paddingHorizontal: wp(4),
    paddingBottom: hp(4),
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cancelTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Normal,
    fontSize: 16,
    color: assets.primaryBlueColor,
  },
  timeTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: 16,
  },
  doneTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Normal,
    fontSize: 16,
    color: assets.primaryBlueColor,
  },
});
