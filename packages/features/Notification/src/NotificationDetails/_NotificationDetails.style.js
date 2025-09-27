import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";
const { height } = Dimensions.get("window");

export default styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: assets.white,
  },
  scrollContainer: { flex: 1, backgroundColor: assets.white },
  viewWrap: {
    paddingHorizontal: wp(4),
  },
  title: {
    color: assets.darkestgray,
    fontSize: assets.fontSizes.h2,
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    marginTop: wp(5),
  },

  message: {
    color: assets.darkestgray,
    fontSize: assets.fontSizes.body,
    fontFamily: assets.fontFamily.NotoSans.Regular,
    marginTop: wp(5),
  },

  row: {
    flexDirection: "row",
    marginTop: wp(4),
  },

  refTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 12,
    color: assets.darkgray,
    //  marginTop: hp(0.5),
  },
  refNumTxt: {
    fontFamily: assets.fontFamily.NotoSans.SemiBold,
    fontSize: 16,
    color: assets.darkestgray,
    textAlign: "left",
  },
  left: {
    marginLeft: wp(4),
    flex: 4,
  },

  flexTxt: { flex: 1, marginTop: wp(1) },
  borderView: {
    borderBottomWidth: 1.5,
    borderColor: assets.gray,
    marginTop: wp(5),
    paddingBottom: wp(2),
  },

  secondaryTitle: {
    color: assets.darkestgray,
    fontSize: 19,
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
  },

  buttonContainer: {
    paddingHorizontal: wp(4),
    justifyContent: "flex-end",
    flex: 1,
    paddingBottom: wp(4),
  },
  secondaryBtn: { marginTop: wp(3) },
});
