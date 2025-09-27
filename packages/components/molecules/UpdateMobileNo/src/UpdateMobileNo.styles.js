import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";
const { height } = Dimensions.get("window");

export default styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  btnHolder: {
    position: "absolute",
    bottom: 80,
    left: 10,
    right: 10,
  },
  title: {
    color: "#333333",
    fontSize: 25,
    margin: 15,
    lineHeight: 28,
    fontWeight: "bold",
    alignSelf: "center",
    marginTop: height * 0.08,
  },
  tncAlertContainer: {
    borderRadius: 8,
    backgroundColor: COLORS.lightRed,
    padding: 20,
    margin: 10,
    flexDirection: "row",
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    //alignItems: "center",
  },
  tncAlertText: {
    color: "#333333",
    fontSize: 14,
    fontFamily: "Noto Sans",
    marginHorizontal: 0,
  },
  supportContainer: {
    borderRadius: 8,
    backgroundColor: "#F2F2F2",
    padding: 20,
    margin: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  supportText: {
    color: "#333333",
    fontSize: 14,
    paddingHorizontal: 5,
  },
  hypertext: {
    color: COLORS.blue2,
    fontSize: 16,
    fontFamily: "Noto Sans",
    fontWeight: "bold",
  },
  checkboxContainer: {
    marginEnd: 5,
  },
  normalText: {
    color: COLORS.darkestgray,
    fontSize: 16,
    fontFamily: "Noto Sans",
  },
  bottomComponentContainer: {
    flex: 1,
    marginBottom: 50,
    //marginTop: 50,
    justifyContent: "flex-end",
  },
  centered_view: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.white,
  },
  bgImage: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
  },
  ackContainer: {
    flex: 1,
  },
  ackButtonContainer: {
    //width: "100%",
    marginHorizontal: 20,
  },
  ackMsgBold: {
    color: COLORS.white,
    fontFamily: "MetLife Circular",
    fontSize: 25,
    fontWeight: "bold",
    alignSelf: "center",
  },
  ackMsgNormal: {
    color: COLORS.white,
    fontFamily: "Noto Sans",
    fontSize: 16,
    alignSelf: "center",
  },
  ackMsgContainer: {
    marginTop: 15,
  },
});
