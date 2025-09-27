import { StyleSheet } from "react-native";

import * as assets from "@metlife-one/assets";

export default styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  text: {
    fontSize: 20,
    fontWeight: "700",
  },
  errText: {
    color: assets?.secondaryRedishColor,
    fontSize: 12,
    left: 15,
    top: 5,
  },
  outter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    borderWidth: 2,
    borderColor: assets?.darkestgray,
  },
  outterErr: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    borderWidth: 2,
    borderColor: assets?.secondaryRedishColor,
  },
  inner: {
    width: 12,
    height: 12,
    backgroundColor: assets?.darkestgray,
    borderRadius: 6,
  },
  wrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  contentWrapper: {
    width: "50%",
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  contText: {
    flex: 1,
    fontSize: 16,
    color: assets?.darkestgray,
    fontFamily: assets?.fontFamily?.NotoSans?.Regular,
    marginLeft: 8,
    textTransform: "capitalize",
  },
});
