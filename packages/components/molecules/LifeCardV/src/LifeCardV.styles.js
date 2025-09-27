import { StyleSheet } from "react-native";

export default styles = StyleSheet.create({
  centered_view: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#00000099",
  },
  centered_view_DatePicker: {
    //property set will override the default
    justifyContent: "flex-end",
  },
  centered_view_HalfScreen: {
    //property set will override the default
    justifyContent: "flex-end",
  },
  closeIcon: {
    width: 20,
    height: 20,
    marginLeft: 10,
    marginTop: 10,
    marginRight: 5,
  },
  lifeCardStyle: {
    transform: [{ rotateZ: "90deg" }],
    resizeMode: "contain",
  },
});
