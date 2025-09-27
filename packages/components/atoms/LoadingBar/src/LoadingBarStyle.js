import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  modalView: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  whiteView: {
    backgroundColor: "white",
    minHeight: hp(10),
    paddingHorizontal: wp(4),
    paddingBottom: hp(5),
    paddingTop: hp(3),
    borderTopRightRadius: wp(6),
    borderTopLeftRadius: wp(6),
  },
  styleTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: 16,
    color: assets.textDarkColor,
  },
  barView: {
    height: wp(3),
    backgroundColor: assets.neutralColor,
    marginTop: hp(2),
  },
});
