import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import { COLORS } from "@metlife-one/colors";

export const style = StyleSheet.create({
  cardContainer: {
    flexDirection: "row",
    //height: 152,
    //paddingVertical: 15,
    backgroundColor: COLORS.white,
    borderRadius: 8,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    paddingRight: 19,
    shadowColor: COLORS.darkgray,
    elevation: 3,
  },
  container: {
    flex: 3 / 7,
    justifyContent: "center",
    //  marginRight: 15,
  },
  logoStyle: {
    height: 152,
    width: 130,
    resizeMode: "contain",
  },
  logoStyle: {
    height: 152,
    width: 130,
    resizeMode: "contain",
  },
  contentContainer: {
    flex: 4 / 7,
    justifyContent: "space-around",
    // borderWidth: 1,
    // flex: 1,
    // borderWidth: 1,
  },
});
