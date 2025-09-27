import { COLORS } from "@metlife-one/colors/src";
import { StyleSheet, Dimensions } from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
export default styles = StyleSheet.create({
  centered_view: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#00000099",
  },
  centered_view_DatePicker: {
    //property set will override the default
    justifyContent: "flex-end",
  },
  centered_view_HalfScreen: {
    //property set will override the default
    justifyContent: "flex-end"
  },
  modal_wraper: {
    flex: 1,
    top: 50,
    bottom: 0,
    left: 0,
    right: 0,
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 20,
    paddingBottom: 50,
  },
  modal_wraper_oneFourthScreen : {
    top: '70%'
  },
  modal_wraper_DatePicker: {
    //property set will override the default
    flex: 0,
    height: "65%",
  },
  modal_wraper_HalfScreen: {
    //property set will override the default
    flex: 0,
    height: "60%",
  },
  modal_wraper_lockedScreen: {
    //property set will override the default
    flex: 0,
    // height: "50%", //TODO kienwah reusable problem rahul/a
  },
  /**
   * Used in 360 code modal_wraper_lockedScreen_a please dont change or delete
   */
  modal_wraper_lockedScreen_a: {
    //property set will override the default
    flex: 0,
    height: hp(42),
  },
  centered_view_lockedScreen: {
    //property set will override the default
    justifyContent: "flex-end",
  },
  /**
   * Used in 360 code centered_view_lockedScreen_a please dont change or delete
   */
  centered_view_lockedScreen_a: {
    //property set will override the default
    justifyContent: "flex-end",
  },
  modal_wraper_otpLock: {
    //property set will override the default
    flex: 0,
    borderWidth: 0,
    //height: "38%",
  },
  centered_view_otpLock: {
    //property set will override the default
    justifyContent: "flex-end",
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 5,
    marginTop: 5,
  },
  closeIcon: {
    width: 20,
    height: 20,
    marginLeft: 10,
    marginTop: 10,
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
    borderWidth: 1,
    borderColor: COLORS.gray,
    marginHorizontal: 16,
    marginTop: 15,
    marginBottom: 15,
  },
  dView: {
    width: 40,
  },
  modal_wraper_warning: {
    //property set will override the default
    flex: 0,
    //height: "40%",
  },
  centered_view_warning: {
    //property set will override the default
    justifyContent: "flex-end",
  },
});
