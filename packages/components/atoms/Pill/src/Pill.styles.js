import { StyleSheet } from "react-native";

export default styles = StyleSheet.create({
  container: {
    borderWidth: 2,
    borderColor: "#D9D9D6",
    alignItems: "center",
    justifyContent: "center",
    minWidth: 78,
    minHeight: 39,
    backgroundColor: "#ffffff",
    borderRadius: 30,
    padding: 5,
    flexDirection: "row",
  },

  container_pressed: {
    borderColor: "#007ABC",
    backgroundColor: "#007ABC",
  },

  container_selected: {
    borderColor: "#007ABC",
  },

  container_LOGIN: {
    width: "100%",
    backgroundColor: "#a7a8aa",
  },

  container_FORGOTPWD: {
    //width: '50%',
    backgroundColor: "transparent",
  },

  container_Type1: {
    width: "23%",
    backgroundColor: "#fd687b",
    margin: 3,
  },

  container_Type2: {
    width: "25%",
    backgroundColor: "#6633aa",
    margin: 2,
  },

  container_Type3: {
    width: "23%",
    backgroundColor: "#transparent",
    borderColor: "#0000FF",
    borderWidth: 1,
    margin: 2,
  },

  text: {
    color: "#333333",
    fontWeight: "normal",
    fontFamily: "Noto Sans",
    fontSize: 14,
    marginHorizontal: 5,
    //backgroundColor: "red",
    //flex: 1
  },

  text_pressed: {
    color: "#ffffff",
    fontWeight: "bold",
  },

  text_FORGOTPWD: {
    color: "#000000",
  },

  text_Type3: {
    color: "#000000",
    fontWeight: "bold",
  },
});
