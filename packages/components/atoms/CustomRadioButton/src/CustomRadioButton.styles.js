import { StyleSheet } from "react-native";
import { COLORS } from "../styles/colors";

export default styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 20,
    fontWeight: "700",
  },
  errText: {
    color: COLORS.red,
    fontSize: 12,
    left: 15,
    top: 5,
  },
  outter: {
    width: 24,
    height: 24,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    borderWidth: 2,
    borderColor: COLORS.darkblue,
  },
  outterErr: {
    width: 24,
    height: 24,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    borderWidth: 2,
    borderColor: COLORS.red,
  },
  inner: {
    width: 12,
    height: 12,
    backgroundColor: COLORS.darkestgray,
    borderRadius: 10,
  },
  wrapper: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginTop: 10,
  },
  contentWrapper: {
    marginHorizontal: 15,
    alignItems: "center",
  },
  contText: {
    fontSize: 22,
    textTransform: "capitalize",
  },
});
