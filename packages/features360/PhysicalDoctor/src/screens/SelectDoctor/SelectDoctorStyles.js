import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";
export default styles = StyleSheet.create({
  safearea: { flex: 1, backgroundColor: assets.textLightColor },
  container: { flex: 1 },
  bottom: {
    justifyContent: "flex-end",
    paddingHorizontal: wp(4),
    paddingTop: wp(4),
    backgroundColor: assets.textLightColor,
  },
  wrapCard: { marginHorizontal: wp(4) },
});
