import { fontFamily, fontSizes } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors";
import { StyleSheet, Dimensions } from "react-native";

export const style = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    marginTop: 20,
  },
  btn: {
    width: 150,
    padding: 15,
  },
  yourAccLbl: {
    color: "#000",
    fontSize: 16,
    margin: 15,
    lineHeight: 20,
    // fontWeight: "bold",
    alignSelf: "center",
    marginTop: 100,

    // justifyContent: "center",
  },
  helpContainer: {
    paddingLeft: 16,
    marginVertical: 10,
  },
  helpTitle: {
    color: COLORS.darkestgray,
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: fontSizes.h3,
    lineHeight: 24,
    letterSpacing: 0,
    marginBottom: 9,
  },
});
