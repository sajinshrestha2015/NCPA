import { StyleSheet } from "react-native";
import { COLORS } from "../styles/colors";

export default styles = StyleSheet.create({
  container: {
    margin: 5,
  },
  stackContainer: {
    margin: 5,
  },  
  rowContainer: {
    flexDirection: "row",
    width: "100%",
    margin: 5,
  },
  rowContainerSideAlign: {
    flexDirection: "row",
    width: "100%",
    margin: 5,
    justifyContent: "space-between",
  },
  title: {
    color: COLORS.darkgray,
    fontSize: 12,
  },
  value: {
    color: COLORS.darkestgray,
    fontSize: 16,
    marginTop: 3
  },
  titleLeft: {
    color: COLORS.darkgray,
    fontSize: 12,
    width: "35%",
  },
  valueLeft: {
    color: COLORS.darkestgray,
    fontSize: 16,
    width: "65%",
  },
  valueRight: {
    color: COLORS.darkestgray,
    fontSize: 16,
    textAlign: "right",
    width: "65%",
  },
});
