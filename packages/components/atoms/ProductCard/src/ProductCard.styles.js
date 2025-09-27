import {StyleSheet} from "react-native";
import * as assets from "@metlife-one/assets";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";


export default styles = StyleSheet.create({
  productContainer: {
    borderRadius: 8,
    backgroundColor: assets.white,
    marginBottom: 10,
    width: wp(90),
    alignSelf: 'center',
    marginHorizontal: 7
  },


  productImage: {
    width: "100%",
    height: wp(36),
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8
  },

  productTitle: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    color: assets.darkestgray,
    fontSize: assets.fontSizes.h3,
    marginTop: 13
  },

  prodDescription: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    color: assets.darkestgray,
    fontSize: assets.fontSizes.secondary,
    marginTop: 5
  },

  prodDetailText: {
    fontFamily: assets.fontFamily.NotoSans.Bold,
    fontSize: assets.fontSizes.secondary,
    color: assets.blue2,
    marginVertical: 10
  },

  subContainer: {
    paddingHorizontal: 16,
    flexDirection: "row"

  },
  heartImage: {
    height: wp(6),
    width: wp(6),
    marginVertical: 15
  }
});
