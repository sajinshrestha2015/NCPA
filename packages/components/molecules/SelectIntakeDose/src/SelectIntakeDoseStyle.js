import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  container: {
    paddingHorizontal: wp(4),
    backgroundColor: assets.textLightColor,
    paddingBottom: hp(3),
    marginBottom: hp(2),
    paddingBottom: hp(2),
    paddingTop: hp(3),
  },
  margin: { marginTop: 10 },
  row: { flexDirection: "row", alignItems: "center" },
  icon: { height: wp(6), width: wp(6) },
  intakeTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: 16,
    color: assets.textDarkColor,
    marginLeft: wp(2),
  },
  gap: { height: hp(2), backgroundColor: assets.neutralColor },
});
