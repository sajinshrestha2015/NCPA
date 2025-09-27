import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";
import * as assets from "@metlife-one/assets";
const { height } = Dimensions.get("window");

export default styles = StyleSheet.create({
    container: {
        padding: 8,
        paddingStart: -5,
        display: "flex",
        flexDirection: "row"
    },
    childContainer: {
        backgroundColor: COLORS.white,
        borderTopEndRadius: 8,
        borderBottomEndRadius: 8,
        shadowColor: "#0000001A",
        shadowOpacity: 2,
        shadowRadius: 5,
        padding: 5,
        height: "100%",
        width: "100%"
    },
    linearGradient: {
        borderBottomLeftRadius: 8,
        borderTopLeftRadius: 8,
        height: "100%",
        width: 8
    },
    numOfPolicies: {
        paddingTop: 10,
        fontSize: 19,
        fontFamily: assets.fontFamily.MetLifeCircular.Bold,
        color: COLORS.darkestgray
    }
});