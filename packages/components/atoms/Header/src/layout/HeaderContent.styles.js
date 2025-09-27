import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";

export default style = StyleSheet.create({
  
  container: {
    // flex: 1,
    flex: 0,
    flexDirection: "column",
    marginTop: 10,
    marginBottom: 10,
  },
  firstRow: {
    flex: 0,
    flexDirection: "row",
    paddingBottom: 5,
  },
  secondRow: {
    flex: 1,
    flexDirection: "column",
    paddingTop: 5,
  },
  contentLeft: {
    flex: 1,
    marginHorizontal: 16,
    alignItems: "flex-start",
  },
  contentMiddle: {
    flex: 3,
    alignItems: "center",
  },
  contentRight: {
    flex: 1,
    // flexDirection: "row"  -- inherited from parent container.
    marginHorizontal: 16,
    alignItems: "flex-end",
    
  },
  title: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "bold",
    textAlign: "center"
  },
  iconBack: {
    width: 24,
    height: 24,
    // marginLeft: 10,
    // marginTop: 0,
    // marginRight: 5,
  },
  iconClose: {
    width: 24,
    height: 24,
    // marginLeft: 10,
    // marginTop: 0,
    // marginRight: 5,
  },

  // Expanded section
  stepContainer: {
    marginHorizontal: 20,
  },
  stepText: {
    fontSize: 12,
    color: COLORS.white,
  },
  expandedTitleContainer: {
    marginHorizontal: 16,
  },
  expandedTitle: {
    fontSize: 25,
    color: COLORS.white,
    fontWeight: "bold",
  },

  // Use to debug boundary of elements.  Set borderWidth to > 0 to show boundary.
  border: {
    borderWidth: 0,
    borderColor: COLORS.black,
  }
});