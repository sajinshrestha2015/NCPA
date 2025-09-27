import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export const styles = StyleSheet.create({
  styleBottom: { flex: 1, justifyContent: "flex-end" },
  bottomView: { backgroundColor: "white", paddingVertical: hp(2.5) },
  dotView: {
    height: wp(2.5),
    width: wp(2.5),
    borderRadius: wp(2.5),
  },
  loaderView: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: wp(10),
    alignSelf: "center",
  },
});
