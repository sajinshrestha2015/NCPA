import { StyleSheet, Platform } from "react-native";

import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  MainTouchable: {
    marginVertical: 5,
  },
  CheckboxContainer: {
    flex: 1,
    padding: 22,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: Platform.OS === "ios" ? 25 : 0,
  },
  showSelectedButton: {
    padding: 20,
    marginTop: 25,
    alignSelf: "stretch",
    backgroundColor: "#5D52FF",
  },
  buttonText: {
    fontSize: 20,
    color: "#ffffff",
    textAlign: "center",
    alignSelf: "stretch",
  },
  mainView: {
    flex: 1,
    justifyContent: "center",
    //alignItems: "left",
  },
  mainUI: {
    marginTop: 2,
    padding: 2.5,
    borderRadius: 6,
    width: 24,
    height: 24,
    backgroundColor: "#707070",
  },
  mainUIdisabled: {
    padding: 2.5,
    borderRadius: 6,
    width: 24,
    height: 24,
    backgroundColor: "#A7A8AA",
  },
  selectedUI: {
    flex: 1,
    justifyContent: "center",
    //alignItems: "left",
  },
  selectedUIInner: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: 19,
    height: 19,
    backgroundColor: "#FFFFFF",
    borderRadius: 4,
  },
  checkboxTickImg: {
    width: 13,
    height: 9,
    resizeMode: "contain",
  },
  uncheckedCheckbox: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 4,
  },
  disabled: {
    flex: 1,
    backgroundColor: "#D9D9D6",
    borderRadius: 4,
  },
  checkboxLabel: {
    fontSize: assets.fontSizes.h4,
    color: assets.darkestgray,
    fontFamily: assets.fontFamily.NotoSans.Regular,
  },
  checkboxLabelGap: {
    width: 5,
  },
  checkboxReqLabelGap: {
    height: 0,
  },
});
