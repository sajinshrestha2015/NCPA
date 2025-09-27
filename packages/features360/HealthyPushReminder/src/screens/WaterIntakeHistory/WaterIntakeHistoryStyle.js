import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";
export default styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: assets.textLightColor,
  },
  container: { backgroundColor: assets.textLightColor, paddingBottom: hp(3) },
  tabView: {
    flexDirection: "row",
    paddingTop: hp(3),
    backgroundColor: assets.textLightColor,
    paddingBottom: hp(2),
    paddingHorizontal: wp(4),
  },
  tabWrap: {
    borderRadius: wp(8),
    height: hp(5),
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: wp(2),
    marginRight: wp(1),
    //  flex: 1,
    width: wp(22),
  },
  tabTxt: { fontFamily: assets.fontFamily.NotoSans.Regular, fontSize: 14 },
  padding: {
    paddingHorizontal: wp(4),
    marginTop: hp(3),
  },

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

  chartContainer: {
    alignItems: "center",
  },

  modalContent: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: wp(4),
    borderWidth: 1,
    // marginTop: 15,
    borderColor: "#177AD5",
    paddingVertical: hp(2),
    marginHorizontal: wp(4),
    borderRadius: wp(3),
  },
  closeButton: {
    //  position: 'absolute',
    top: 20,
    right: 20,
    padding: 10,
    borderWidth: 1,
  },
  closeButtonText: {
    color: "#177AD5",
    fontSize: 16,
  },
  triangle: {
    width: 0,
    height: 0,
    position: "absolute",
    top: -10,
    left: 40,
    borderLeftWidth: 10,
    borderLeftColor: "transparent",
    borderRightWidth: 10,
    borderRightColor: "transparent",
    borderBottomWidth: 10,
    borderBottomColor: "#007ABC",
  },
  triangle2: {
    width: 0,
    height: 0,
    position: "absolute",
    top: -7.5,
    left: 41,
    borderLeftWidth: 9,
    borderLeftColor: "transparent",
    borderRightWidth: 9,
    borderRightColor: "transparent",
    borderBottomWidth: 9,
    borderBottomColor: "#fef6f7",
    // borderBottomColor: 'red',
  },

  boxView: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: wp(4),
    borderWidth: 1,
    // marginTop: 15,
    borderColor: "#177AD5",
    paddingVertical: hp(2),
    marginHorizontal: wp(4),
    borderRadius: wp(3),
    marginTop: hp(6),
  },
});
