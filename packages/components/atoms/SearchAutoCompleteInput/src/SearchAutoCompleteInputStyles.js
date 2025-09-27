import { COLORS } from "@metlife-one/colors";

import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export default styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.whitegray,
  },
  btn: {
    width: 150,
    padding: 15,
  },
  searchCard: {
    backgroundColor: COLORS.white,
    paddingVertical: 20,
    paddingHorizontal: wp(4),
  },
  searchContainer: {
    flexDirection: "row",
    // marginBottom: 20,
    alignItems: "center",
  },
  searchBox: {
    flex: 0.9,
  },
  filterbox: {
    flex: 0.1,
    alignItems: "flex-end",
    justifyContent: "flex-end",
  },
  iconStyle: {
    height: 24,
    width: 24,
  },
  verticalLine: {
    borderBottomWidth: 2,
    borderBottomColor: COLORS.gray,
    marginTop: 10,
  },
});
