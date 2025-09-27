import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  main: { flex: 1 },
  padding: { paddingHorizontal: wp(4) },
  styleImg: {
    height: wp(86),
    width: wp(100),
    alignSelf: "center",
    marginTop: hp(8),
  },
  txt1: {
    textAlign: "center",
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h2,
    color: assets.textLightColor,
    marginTop: hp(4),
    lineHeight: 30,
  },
  txt2: {
    textAlign: "center",
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.body,
    color: assets.textLightColor,
    marginTop: hp(2),
    paddingHorizontal: wp(4),
    lineHeight: 23,
  },
  safearea: { flex: 1, paddingBottom: hp(3) },
  bottom: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: wp(5),
    paddingBottom: wp(6),
  },
});
