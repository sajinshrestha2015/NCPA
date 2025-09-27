import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";
const { height } = Dimensions.get("window");

export default styles = StyleSheet.create({
  bodyContainer: {
    padding: 10,
    height: "100%",
  },
  cardContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    shadowColor: "#0000001A",
    shadowOpacity: 2,
    margin: 5,
    padding: 15,
  },
  titleRow: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  titleText: {
    marginTop: 10,
    color: COLORS.darkestgray,
    fontSize: 19,
    textAlign: "left",
    justifyContent: "flex-start",
    fontWeight: "bold",
    fontFamily: "MetLife Circular",
  },
  titleIcon: {
    width: 32,
    height: 32,
  },
  descText: {
    paddingTop: 10,
    paddingRight: 50,
    color: COLORS.darkestgray,
    fontSize: 14,
    textAlign: "left",
    justifyContent: "flex-start",
    fontFamily: "MetLife Circular",
  },
  remarkText: {
    color: COLORS.darkgray,
    fontSize: 12,
    fontFamily: "Noto Sans",
    textAlign: "left",
    paddingTop: 5,
  },
  faqText: {
    color: COLORS.blue2,
    fontSize: 14,
    fontWeight: "bold",
    fontFamily: "Noto Sans",
    textAlign: "center",
  },
});
