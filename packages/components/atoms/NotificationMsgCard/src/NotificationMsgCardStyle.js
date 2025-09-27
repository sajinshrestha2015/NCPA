import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";
export default styles = StyleSheet.create({
  messageContainer: {
    paddingVertical: wp(4),
    borderBottomWidth: 1,
    borderColor: assets.neutralDarkColor,
  },
  row: { flexDirection: "row" },
  redDot: {
    width: wp(3),
    height: wp(3),
    backgroundColor: assets.red,
    borderRadius: wp(3),
    marginTop: wp(1.5),
  },
  txtView: { flex: 1, borderWidth: 0, marginLeft: wp(3) },
  messageTitleText: {
    color: assets.darkestgray,
    fontSize: assets.fontSizes.body,
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
  },
  descText: {
    marginTop: wp(1),
    fontSize: 14,
    color: assets.darkestgray,
    fontFamily: assets.fontFamily.NotoSans.Regular,
  },
  dateText: {
    marginTop: wp(1),
    fontSize: 12,
    color: assets.darkgray2,
    fontFamily: assets.fontFamily.NotoSans.Regular,
  },
  padding: { marginLeft: wp(3) },
});
