import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export default styles = StyleSheet.create({
  headerView: {
    width: wp(100),
    paddingTop: hp(5),
    paddingBottom: hp(2),
  },
  header_wraper_medium: {
    width: wp(100),
    paddingTop: hp(3),
    paddingBottom: hp(2),
    height: wp(16),
    paddingHorizontal: wp(4),
  },

  header_wraper_small: {
    width: wp(100),
    paddingTop: hp(3),
    paddingBottom: hp(2),
    height: wp(5),
    paddingHorizontal: wp(4),
  },

  header_wraper_large: {
    width: wp(100),
    paddingTop: hp(3),
    paddingBottom: hp(2),
    paddingHorizontal: wp(1),
    height: wp(24),
    paddingHorizontal: wp(4),
  },

  styleHeader: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
  },
  styleHeader1: { width: wp(60), alignItems: "center" },
  headerIcon: { tintColor: "white", height: wp(6), width: wp(6) },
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
    marginTop: hp(3),
    fontWeight: "bold",
    fontFamily: "MetLife Circular",
  },
  container: {
    paddingHorizontal: wp(3.5),
  },
  backgroundColor_white: {
    backgroundColor: COLORS.white,
  },
  backgroundColor_transparent: {
    backgroundColor: COLORS.transparent,
  },
});
