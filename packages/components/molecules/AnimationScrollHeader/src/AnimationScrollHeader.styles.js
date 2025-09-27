import { StyleSheet, Dimensions, Platform } from "react-native";
import { COLORS } from "@metlife-one/colors";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  headerView: {
    width: wp(100),
    paddingTop: hp(3),
    paddingBottom: hp(2),
    // height: Platform.OS === "android" ? hp(24) : hp(24),
    // height: hp(22),
  },
  header_wraper_medium: {
    width: wp(100),
    paddingTop: hp(3),
    paddingBottom: hp(2),
    height: wp(16),
    paddingHorizontal: wp(4),
    zIndex: 10,
  },

  header_wraper_small: {
    width: wp(100),
    paddingTop: hp(3),
    paddingBottom: hp(2),
    paddingHorizontal: wp(1),
    height: wp(5),
    paddingHorizontal: wp(4),
    zIndex: 10,
  },

  header_wraper_large: {
    width: wp(100),
    paddingTop: hp(3),
    paddingBottom: hp(2),
    paddingHorizontal: wp(1),
    height: wp(24),
    paddingHorizontal: wp(4),
    zIndex: 10,
  },

  styleHeader: {
    justifyContent: "space-between",
    flexDirection: "row",
    zIndex: 10,
    // alignItems: "center",
  },
  styleHeader1: { width: wp(60), alignItems: "center" },
  headerIcon: {
    tintColor: "white",
    height: wp(5.5),
    width: wp(5.5),
    zIndex: 1,
  },
  headerTxt: {
    fontSize: 14,
    color: "white",
    alignSelf: "center",
    fontWeight: "bold",
  },
  headerTxt1: {
    marginTop: hp(1),
    color: "white",
    fontSize: 12,
  },
  headerTxt2: {
    color: "white",
    fontSize: wp(6),
    //fontSize: 14,
    marginTop: hp(3),
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    lineHeight: 25,
  },
  container: {
    paddingHorizontal: wp(3.5),
    // zIndex: 10,
  },
  backgroundColor_white: {
    backgroundColor: COLORS.white,
  },
  backgroundColor_transparent: {
    backgroundColor: COLORS.transparent,
  },
});
