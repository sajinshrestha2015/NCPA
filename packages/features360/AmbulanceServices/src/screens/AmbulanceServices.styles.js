import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

export default style = StyleSheet.create({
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
    paddingVertical: 5,
    paddingHorizontal: wp(4)
  },
  searchContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  searchBox: {
    flex: 0.9,
  },
  filterbox: {
    flex: 0.1,
    alignItems: "flex-end",
    justifyContent: "flex-end",
    paddingBottom: 10,
  },
  iconStyle: {
    height: 24,
    width: 24,
  },
  verticalLine: {
    borderBottomWidth: 2,
    borderBottomColor: COLORS.gray,
    marginTop: 10,
    width: "92%",
    alignSelf: "center"
    // paddingHorizontal: wp(4)
  },

  tagBoxContainer: {
    paddingHorizontal: wp(4),
    paddingBottom: wp(5)
  }

});
