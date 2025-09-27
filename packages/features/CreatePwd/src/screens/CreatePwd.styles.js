import { StyleSheet, Dimensions } from "react-native";
const { height } = Dimensions.get("window");

// import { COLORS } from "../../../assets/styles/colors";
export default styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  buttonWraper: {
    position: "absolute",
    margin: 5,
    right: 5,
    left: 5,
    bottom: 5,
    alignSelf: "stretch",
    marginTop: 10,
  },
  button: {
    width: Dimensions.get("window").width / 3,
    height: 50,
    backgroundColor: "#007abc",
    margin: 10,
  },
  buttonTite: {
    flex: 1,
    color: "#ffffff",
    fontSize: 16,
    textAlign: "center",
    textAlignVertical: "center",
    top: 15,
  },
  body: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
  },
  mContent: {
    color: "#707070",
    fontSize: 16,
    margin: 15,
    lineHeight: 20,
  },
  mContent_holder: {
    width: "100%",
  },
  input: {
    borderColor: "#000",
    borderWidth: 1,
    height: 45,
    margin: 12,
    textAlign: "left",
    // padding: 10,
    paddingLeft: 10,
  },
  yourAccLbl: {
    color: "#333333",
    fontSize: 25,
    margin: 15,
    lineHeight: 28,
    fontWeight: "bold",
    alignSelf: "center",
    marginTop: height * 0.08,
    // justifyContent: "center",
  },

  checkBox: {
    width: 24,
    height: 24,
  },
  rememberLbl: {
    fontSize: 16,
    color: "#333333",
    marginLeft: 8,
  },

  needHelpContainer: {
    paddingTop: 5,
    paddingHorizontal: 15,
  },
  inputHolder: {
    paddingLeft: 16,
    paddingRight: 16,
  },
  pwdInput: {
    marginTop: 15,
  },
  versionLbl: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    bottom: 20,
    padding: 15,
    // marginTop: 60, // padding: 20,
  },

  versionTxt: {
    color: "#75787B",
    fontSize: 12,
  },
  signInBtn: {
    // marginLeft: 16,
    // marginRight: 16,
    marginHorizontal: 16,
    marginVertical: 11,
  },
  passwordShould: {
    fontSize: 14,
    fontWeight: "bold",
    fontFamily: "Noto Sans",
    color: "#000000",
  },

  createpwdCriteriaDtlTxt: {
    fontSize: 14,
    fontFamily: "Noto Sans",
    color: "#333333",
    padding: 2,
  },
  createpwdCriteriaDtl: {
    // paddingVertical: -10,
    paddingHorizontal: 0,
    paddingTop: 5,
    flexDirection: "column",
  },
  pwdCriteriaContainer: {
    //marginTop: 10,
    paddingTop: 10,
    paddingHorizontal: 15,
    flexDirection: "column",

    justifyContent: "space-between",
  },
  pwdSame_same: {
    color: "#00c04b",
  },

  pwdSame_notSame: {
    color: "#FF0000",
  },

  pwdValidation_ok: {
    color: "#00c04b",
  },

  pwdValidation_notOk: {
    color: "#FF0000",
  },
  pwdCriteriaIdvdContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
});
