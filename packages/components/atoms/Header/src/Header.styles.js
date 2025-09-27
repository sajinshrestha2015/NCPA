import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors";
import { Dimensions, Platform, StatusBar, StyleSheet } from "react-native";
import { HeaderHeight } from "./Header";

const getImageHeight = (value) => {
  if (value === HeaderHeight.Half) {
    return Dimensions.get("window").height / 2;
  }
  else if (value === HeaderHeight.TwoThird) {
    return Dimensions.get("window").height * 2 / 3;
  }
  else {
    return null;
  }
}

// If image height is fixed, use flex = 1
// If image height is dynamic based on content, use flex = 0
const getContentFlex = (value) => {
  return (value === HeaderHeight.Dynamic) ? 0 : 1;
}

export default styles = StyleSheet.create({
  centered_view: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.white
  },
  container: {
    flex: 0,
    flexDirection: "column",
  },
  content: (headerHeight) => ({
    flex: getContentFlex(headerHeight),
    // flex: 0,
    flexDirection: "column",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 44,
  }),




  header_wrapper: {
    flex: 1,
    top: 20,
    bottom: 0,
    left: 0,
    right: 0,
    width: "100%",
    justifyContent: "flex-start",
    paddingTop: 5,
  },
  header_wrapper_small: {
    height: 88.16,
    justifyContent: "flex-end",
    marginBottom: 20,
  },
  header_wrapper_medium: {
    height: 172,
  },
  header_wrapper_large: {
    height: 414,
  },

  header_wrapper_transparent: {
    height: 88.16,
    justifyContent: "flex-end",
    marginBottom: 20,
  },
  header_wrapper_home: {
    height: 88.16,
    justifyContent: "flex-end",
    marginBottom: 20,
  },



  titleContainer: {
    // flex: 1,
    flexDirection: "row",
    // alignItems: "center",
    justifyContent: "space-between",
    padding: 0,
    marginTop: 0,
    marginBottom: 5,
  },
  leftContent: {
    flexDirection: "row"
  },
  titleTextContainer: {
    height: 20,
    // maxWidth: 300,
  },
  title: {
    color: COLORS.white,
    fontWeight: "bold",
    // alignContent: "flex-start"
  },

  notificationIcon: {
    width: 24,
    height: 24,
    marginLeft: 10,
    marginTop: 0,
    marginRight: 10,
  },
  userIcon: {
    width: 24,
    height: 24,
    marginLeft: 10,
    marginTop: 0,
    marginRight: 5,
  },

  image: imageHeight => ({
    width: "100%",
    justifyContent: "center",
    height: getImageHeight(imageHeight),
  }),
  bgImage: {
    width: "100%",
    justifyContent: "center",
  },
  theme_light: {
    color: COLORS.white,
  },
  theme_dark: {
    color: COLORS.darkestgray,
  },
  backgroundColor_white: {
    backgroundColor: COLORS.white,
  },
  backgroundColor_transparent: {
    backgroundColor: COLORS.transparent,
  },
  border: {
    borderWidth: 0,
    borderColor: 'red'
  },
  stepDesc: {
    fontSize: 25,
    fontFamily: fontFamily.MetLifeCircular.Bold,
    paddingHorizontal: 16,
    paddingBottom: 19,
    paddingTop: 10,
    letterSpacing: -0.25,
    lineHeight:28

  }
});
