import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  safearea: { flex: 1 },
  container: { flex: 1, backgroundColor: assets.textLightColor },
  headerStyle: {
    backgroundColor: assets.textLightColor,
    paddingBottom: hp(2),
    paddingTop: hp(2),
    paddingHorizontal: wp(4),
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: hp(2),
  },
  searchView: {
    borderBottomWidth: 1.8,
    borderColor: assets.activePrimaryDarkColor,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: wp(80),
    paddingHorizontal: wp(2),
  },
  inputView: {
    width: wp(65),
    height: hp(7),
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: assets.fontSizes.h4,
  },
  searchIcon: {
    height: wp(5),
    width: wp(5),
    tintColor: assets.activePrimaryDarkColor,
  },

  styleTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: assets.fontSizes.h4,
    color: assets.textDarkColor,
  },

  container1: {
    paddingTop: hp(3),
    paddingBottom: hp(1),
    paddingHorizontal: wp(4),
    backgroundColor: "#FAFAFA",
  },
  border: {
    marginTop: wp(2.5),
    borderBottomWidth: 1,
    borderColor: "#00000029",
  },
});
