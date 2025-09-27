import { StyleSheet } from "react-native";

export default styles = StyleSheet.create({
  container: {
    //flexDirection: "row",
    //borderBottomWidth: 1,
    //borderBottomColor: "#007ABC",
    //borderWidth: 1,
    //borderColor: "#007ABC",
    textAlign: "left",
    //color:'#ffffff',
    //fontSize: 20,
    width: "100%",
    height: 64,
    justifyContent: "flex-end",
  },
  input: {
    padding: 0,
    //borderColor: '#e8e8e8',
    //borderWidth: 0,
    //borderBottomWidth: 1,
    //borderBottomColor: "#007ABC",
    height: 40,
    width: "100%",
    //marginVertical: 5,
    margin: 0,
    fontSize: 16,
    // fontFamily: "Noto Sans",
    color: "#000000",
    flex: 1,
    textAlign: "center"
  },
  wrapper: {
    height: 42,
    //borderColor: "#00FF00",
    borderBottomWidth: 1,
    flexDirection: "row",
    paddingHorizontal: 5,
    alignItems: "center",
    width:100
  },
  error: {
    color: "#DB0A5B",
    paddingTop: 2,
    fontSize: 12,
    // fontFamily: "Noto Sans",
  },
  description: {
    color: "#75787B",
    paddingTop: 2,
    fontSize: 12,
    // fontFamily: "Noto Sans",
  },
  placeholder: {
    color: "#707070",
    height: 20,
    fontSize: 12,
    // fontFamily: "Noto Sans",
  },
  btnContainer: {
    backgroundColor: '#3B71F3',
    // padding: 15,
    marginVertical: 2,
    alignItems: 'center',
    borderRadius: 30,
    height: 32,
    width: 32,
    marginTop: 10,
    marginLeft: 5,
    marginRight: 5
  },

  text: {
    color: '#ffffff',
    fontWeight: 'bold',
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 4
    //flex: 1
  },
  row: {
    flexDirection: "row"
  }
});
