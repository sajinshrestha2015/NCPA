import { StyleSheet } from "react-native";
import { COLORS } from "@metlife-one/colors";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";


export const style = StyleSheet.create({
  container: {
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    justifyContent: "space-between",
    borderWidth: 2,
    borderColor: COLORS.blue2,
    borderRadius: 30,
    flex: 1,
    maxWidth: "99%",
    paddingHorizontal: wp(4)
  },
  textStyle: {
    fontSize: 14,
    color: COLORS.darkestgray,
  },
  crossIcon: {
    height: 24,
    width: 24,
  },
});
