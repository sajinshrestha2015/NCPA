import { StyleSheet, Dimensions } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { COLORS } from "@metlife-one/colors";
import * as assets from "@metlife-one/assets";
const { height } = Dimensions.get("window");

export default styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: assets.white,
    paddingHorizontal: wp(4),
  },
  titleText: {
    color: assets.darkestgray,
    fontSize: assets.fontSizes.h3,
    textAlign: "left",
    justifyContent: "flex-start",
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    marginTop: wp(5),
  },
  styleTab: {
    borderBottomWidth: 1.5,
    borderColor: assets.neutralDarkColor,
    flexDirection: "row",
    marginTop: wp(7),
  },

  emptyBody: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },

  icon: {
    width: 88,
    height: 102,
    alignSelf: "center",
    marginTop: wp(47),
  },
  emptyTitle: {
    color: assets.darkestgray,
    fontSize: assets.fontSizes.h3,
    textAlign: "center",
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    marginTop: wp(5),
  },

  emptyDesc: {
    color: assets.darkestgray,
    fontSize: assets.fontSizes.secondary,
    textAlign: "center",
    fontFamily: assets.fontFamily.NotoSans.Regular,
    marginTop: wp(3),
  },
});
