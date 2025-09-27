import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  modalView: {
    flex: 1,
    backgroundColor: "#00000099",
    justifyContent: "flex-end",
  },
  contentContainer: {
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    backgroundColor: "white",
    paddingHorizontal: wp(4),
  },
  modalTitle: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h3,
    color: assets.darkestgray,
  },
  modalTxt: {
    marginTop: hp(3),
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.labels,
    marginLeft: wp(2),
  },
  modalTxtInput: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
    borderBottomWidth: 1.8,
    borderColor: assets.activePrimaryDarkColor,
    marginTop: hp(-1),
    paddingHorizontal: wp(2),
  },
  modalBtn: { marginTop: hp(5) },
  bottom: {
    position: "absolute",
    bottom: hp(8),
    left: wp(4),
    right: wp(4),
  },
  top: { marginTop: wp(4) },
  safearea: {
    flex: 1,
    backgroundColor: assets.textLightColor,
    paddingBottom: wp(4),
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 5,
    marginTop: 5,
  },
  closeIcon: {
    width: 20,
    height: 20,
    marginLeft: 10,
    marginRight: 5,
  },
  mTitle: {
    color: "#000",
    fontSize: 14,
    fontWeight: "bold",
    alignSelf: "center",
    justifyContent: "center",
    top: 5,
  },
  lineStyle: {
    borderTopWidth: 1,
    borderColor: assets.neutralDarkColor,
    // marginTop: 15,
    // marginBottom: 15,
  },
  dView: {
    width: 40,
  },
});
