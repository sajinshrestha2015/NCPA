import { StyleSheet } from "react-native";

import * as assets from "@metlife-one/assets";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export default styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  text: {
    fontSize: 20,
    fontWeight: "700",
  },
  errText: {
    color: assets?.secondaryRedishColor,
    fontSize: 12,
    left: 15,
    top: 5,
  },

  viewStyle: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    flexDirection: "row",
    borderColor: assets?.neutralDarkColor,
  },

  circle: {
    borderWidth: 2,
    width: wp(6),
    height: wp(6),
    borderRadius: wp(6),
    justifyContent: "center",
    alignItems: "center",
  },
  innerCircle: {
    borderWidth: 2,
    width: wp(3),
    height: wp(3),
    borderRadius: wp(3),
    backgroundColor: "black",
  },
  inner: {
    width: 12,
    height: 12,
    backgroundColor: assets?.darkestgray,
    borderRadius: 6,
  },
  wrapper: { marginTop: hp(5) },
  contentWrapper: {
    flexDirection: "row",
    paddingVertical: 16,
    borderBottomWidth: 0.8,
  },
  contText: {
    marginLeft: wp(4),
    fontFamily: assets.fontFamily.MetLifeCircular.Regular,
    fontSize: assets.fontSizes.body,
    color: assets.textDarkColor,
  },
});
