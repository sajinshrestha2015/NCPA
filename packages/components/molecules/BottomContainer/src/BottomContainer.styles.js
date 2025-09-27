import { StyleSheet } from "react-native";
import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  container: {
    //flex: 1,
    flexDirection: "row",
    marginTop: 10,
    backgroundColor: assets.white,
    justifyContent: "space-evenly",
    paddingTop: 20,
    paddingBottom: 20,
  },
  bottomRowContainer: {
    width: "45%",
  },
  registerButton: {
    width: "100%",
    backgroundColor: assets.white,
    borderColor: assets.blue2,
    borderWidth: 2,
  },
  loginButton: {
    borderWidth: 2,
    borderColor: assets.blue2,
  },
  textStyle: {
    color: assets.blue2,
  },
});
