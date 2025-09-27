import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";

export default styles = StyleSheet.create({
  
  container: {
    flex: 0,
    flexDirection: "row",
  },
  contentLeft: {
    flex: 2,
    flexDirection: "row",
  },
  contentRight: {
    flex: 1,
    // flexDirection: "row"  -- inherited from parent container.
    alignItems: "flex-end",
  },
  title: {
    color: COLORS.white,
    fontWeight: "bold",
  },
  iconUser: {
    width: 24,
    height: 24,
    marginLeft: 16,
    marginTop: 0,
    marginRight: 5,
  },
  iconNotification: {
    width: 24,
    height: 24,
    marginLeft: 10,
    marginTop: 0,
    marginRight: 16,
  },
  

  // Use to debug boundary of elements.  Set borderWidth to > 0 to show boundary.
  border: {
    borderWidth: 0,
    borderColor: COLORS.black,
  }
});