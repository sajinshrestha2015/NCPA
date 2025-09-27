import { StyleSheet } from "react-native";

export default styles = StyleSheet.create({
    container: {
        // backgroundColor: '#3B71F3',
        flex: 1,
        padding: 10,
        // marginVertical: 5,
        // alignItems: 'center',
        // borderRadius: 8
    },

    textContainer: {
        alignItems: 'center',
        paddingTop: 102
    },

    headerText: {
        color: "#333333",
        fontSize: 25,
        fontWeight: "bold",
        //fontFamily: "MetLife Circular",
        marginBottom: 10
    },

    descText: {
        color: "#333333",
        textAlign: 'center',
        fontSize: 16,
        fontFamily: "Noto Sans",
        lineHeight: 23,
        paddingBottom: 21
    },

    timerText: {
        color: "#333333",
        paddingLeft: 20,
        paddingTop: 15,
        fontSize: 16
    },

    resendText: {
        color: "#007ABC",
        paddingLeft: 20,
        paddingTop: 15,
        fontSize: 16,
        fontWeight: 'bold'
    },

    resendTextDisable: {
        color: "#d9d9d6",
        paddingLeft: 20,
        paddingTop: 15,
        fontSize: 16,
        fontWeight: 'bold'
    },
    buttonContainer: {
        // right: 10,
        // left: 10,
        // position: 'absolute',
        // bottom: 73,
        position: 'relative',
        flex: 1,
        justifyContent: 'flex-end',
        paddingBottom: 53
    },
    spcae: {
        position: 'relative',
        height: 10
    },
    otpTitle: {
        fontSize: 19,
        //fontFamily: "MetLife Circular",
        fontWeight: "bold",
        color: "#333333",
        //width: "100%",
        textAlign: "left",
        borderWidth: 0,
        //marginHorizontal: 10,
        marginBottom: 10,
    },

    otpDesc: {
        fontSize: 16,
        fontFamily: "Noto Sans",
        color: "#333333",
        //width: "100%",
        textAlign: "left",
        borderWidth: 0,
        //marginHorizontal: 10,
        marginBottom: 10,
    },

    otpContainer: {
        //flex: 1,
        marginHorizontal: 13,
        padding: 0,
        marginBottom: 0,
        flexDirection: "column",
        justifyContent: "space-between",
        //borderWidth: 1,
        //marginBottom: 10,
    },

    supportContainer: {
        borderRadius: 8,
        backgroundColor: "#F2F2F2",
        padding: 20,
        margin: 10
    },
    supportText: {
        color: "#333333",
        fontSize: 14,
    },
    supportLink: {
        fontSize: 14,
        color: "#007ABC",
        fontWeight: "bold"
    }
});
