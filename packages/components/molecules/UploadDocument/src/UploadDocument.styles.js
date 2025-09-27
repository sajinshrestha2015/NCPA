import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export const styles = StyleSheet.create({
  buttonStyle: {
    width: wp(52),
  },
  uploadDescription: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: wp(3.2),
    color: assets.neutralDarkestColor,
  },
  marginTop5: {
    marginTop: hp(0.5),
  },
  marginTop10: {
    marginTop: hp(1),
  },
  textContainer: {
    paddingVertical: wp(4),
    alignItems: "center",
  },
  paddingBottom: {
    paddingBottom: hp(2.5),
    paddingHorizontal: wp(4),
  },
  lineStyle: {
    borderBottomColor: assets.neutralDarkColor,
    borderBottomWidth: 1,
  },
  textStyle: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: wp(4),
    color: assets.primaryBlueColor,
  },
  imgStyle: {
    height: hp(5),
    width: hp(5),
    marginRight: wp(2.5),
  },
  trashIcon: {
    height: hp(3),
    width: hp(3),
  },
  fileListContainer: {
    flexDirection: "row",
    paddingVertical: wp(4),
    alignItems: "center",
  },
  listItemStyle: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  crossTouch: {
    flex: 0.1,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    paddingHorizontal: wp(4),
  },
  fileStyle: {
    height: "100%",
    width: "100%",
    resizeMode: "contain",
  },
  previewModal: {
    marginHorizontal: 0,
    marginVertical: 0,
    backgroundColor: assets.black,
  },
});
