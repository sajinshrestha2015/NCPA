import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";
export default styles = StyleSheet.create({
  container: {
    paddingHorizontal: wp(4),
    backgroundColor: assets.textLightColor,
  },
  wrap: {
    paddingVertical: wp(4),
    borderBottomWidth: 1,
    borderColor: assets.neutralDarkColor,
  },
  row: { flexDirection: "row" },
  styleTxtNum: {
    color: assets.darkestgray,
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 16,
  },
  flex: { flex: 1, marginLeft: wp(2) },

  styleTxt: {
    color: assets.darkestgray,
    fontFamily: assets.fontFamily.MetLifeCircular.Regular,
    fontSize: 16,
    textAlign: "left",
  },

  viewStyle: {
    flexDirection: "row",
    marginRight: wp(4),
    alignItems: "center",
  },
  radioRow: {
    flexDirection: "row",
    marginLeft: wp(5),
    marginTop: wp(4),
  },

  circle: {
    borderWidth: 2,
    width: wp(6),
    height: wp(6),
    borderRadius: wp(6),
    justifyContent: "center",
    alignItems: "center",
    borderColor: assets.darkestgray,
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

  contText: {
    marginLeft: wp(1),
    fontFamily: assets.fontFamily.MetLifeCircular.Regular,
    fontSize: 16,
    color: assets.textDarkColor,
  },
});
