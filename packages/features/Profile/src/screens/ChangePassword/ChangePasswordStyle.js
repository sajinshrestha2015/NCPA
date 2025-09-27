import { StyleSheet } from "react-native";
import { COLORS } from "@metlife-one/colors";
import * as assets from "@metlife-one/assets";

export const styles = StyleSheet.create({
  pwdInput: {
    marginTop: 15,
  },
  forgetPasswordTextStyle: {
    flex: 1,
    fontSize: assets.fontSizes.h4
  },
  signInBtn: {
    flex: 1,
    position: 'absolute',
    bottom: 0,
    marginBottom: 30,
    justifyContent: 'center',
    alignSelf: 'center',
    width: '90%'
  },
  headingStyle: {
    color: COLORS.darkestgray,
    fontSize: assets.fontSizes.h2,
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    alignSelf: 'center',
  },
  mainContainerStyle: {
    flex: 1,
    backgroundColor: COLORS.white
  },
  containerStyle: {
    paddingHorizontal: 16,
    paddingTop: '20%',
  },
  newPassStyle: {
    marginVertical: 10,
    marginHorizontal: 16,
    flexDirection: "column",
    alignItems: "center",
    flex: 0
  },
  passinfoTitle: {
    color: COLORS.darkestgray,
    textAlign: "left",
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.secondary,
    marginVertical: 10
  },


});
