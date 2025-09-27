import { StyleSheet } from "react-native";
import * as assets from "@metlife-one/assets";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export default styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderWidth: 2,
    borderRadius: 8,
    borderColor: assets.blue2,
    justifyContent: "space-evenly",
    padding: 15,
    width: wp(91.46),
    alignSelf: "center",
    backgroundColor: assets.white,
    marginTop: 20,
  },

  title: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    color: assets.darkestgray,
    fontSize: assets.fontSizes.h3,
  },

  description: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    marginTop: 5,
    color: assets.darkestgray,
  },

  featureText: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.secondary,
    marginTop: 29,
    color: assets.blue2,
  },

  userIcon: {
    height: wp(9),
    width: wp(9),
  },
});
