import { StyleSheet } from "react-native";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  container: {
    //flexDirection: "row",
    //borderBottomWidth: 1,
    //borderBottomColor: "#007ABC",
    //borderWidth: 1,
    //borderColor: "#007ABC",
    textAlign: "left",
    //color:'#ffffff',
    //fontSize: 20,
    width: "100%",
    height: 64,
    justifyContent: "flex-end",
  },
  input: {
    padding: 0,
    //borderColor: '#e8e8e8',
    //borderWidth: 0,
    //borderBottomWidth: 1,
    //borderBottomColor: "#007ABC",

    height: 40,
    width: "100%",
    //marginVertical: 5,
    margin: 0,
    fontSize: 16,
    // fontFamily: "Noto Sans",
    // color: "#000000",
    flex: 1,
  },
  wrapper: {
    height: 42,
    //borderColor: "#00FF00",
    borderBottomWidth: 1,
    flexDirection: "row",
    paddingHorizontal: 5,
    alignItems: "center",
  },
  error: {
    color: "#DB0A5B",
    paddingTop: 2,
    fontSize: 12,
    // fontFamily: "Noto Sans",
  },
  description: {
    color: "#75787B",
    paddingTop: 2,
    fontSize: 12,
    // fontFamily: "Noto Sans",
  },
  placeholder: {
    color: "#707070",
    height: 20,
    fontSize: 12,
    paddingLeft: 5,
    // fontFamily: "Noto Sans",
  },
  eyeIcon: {
    width: 24,
    height: 24,
  },
  rightTxt: {
    marginLeft: 16,
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: 14,
    color: assets.activePrimaryDarkColor,
  },
});
