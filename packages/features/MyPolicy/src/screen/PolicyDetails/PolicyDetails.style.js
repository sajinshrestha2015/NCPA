import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";
import * as assets from "@metlife-one/assets";
const { height } = Dimensions.get("window");

export default styles = StyleSheet.create({
    bodyContainer: {
        // padding: 10,
        height: "100%",
    },
    headerContainer: {
        padding: 15
    },
    cardContainer: {
        backgroundColor: COLORS.white,
        borderRadius: 8,
        shadowColor: "#0000001A",
        shadowOpacity: 2,
        margin: 5,
        padding: 15
    },
    icon:{
        marginRight:20,
    },
    iconRow: {
        display: "flex",
        flexDirection: "row",
        // justifyContent: "space-between"
    },
    numOfPolicies: {
        paddingTop: 10,
        fontSize: 19,
        fontFamily: assets.fontFamily.MetLifeCircular.Bold,
        color: COLORS.darkestgray
    },
    infoContainer: {
        padding: 10
    },
    titleRow: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between"
    },
    title: {
        fontSize: assets.fontSizes.h3,
        fontFamily: assets.fontFamily.MetLifeCircular.Bold,
        color: COLORS.darkestgray
    },
    titleIcon: {
        width: 32,
        height: 32
    },
    policyNumContainer: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        paddingTop: 10,
        paddingBottom: 10
    },
    label: {
        fontSize: assets.fontSizes.labels,
        color: COLORS.darkgray2,
        fontFamily: assets.fontFamily.NotoSans.Regular,
        flex: 1
    },
    value: {
        fontSize: assets.fontSizes.body,
        color: COLORS.darkestgray,
        fontFamily: assets.fontFamily.NotoSans.SemiBold,
        flex: 2
    },
    bottomRow: {
        paddingTop: 5,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between"
    },
    seeDetails: {
        color: COLORS.blue2,
        fontFamily: assets.fontFamily.NotoSans.Bold,
        fontSize: 13,
        flex: 1,
        marginTop: 5
    },
    nextPremium: {
        flex: 1,
        textAlign: "right",
        fontFamily: assets.fontFamily.NotoSans.Regular,
        fontSize: assets.fontSizes.labels
    },
    boldText: {
        fontFamily: assets.fontFamily.NotoSans.Bold,
        fontSize: assets.fontSizes.labels
    },
    inactiveText: {
        fontFamily: assets.fontFamily.NotoSans.Bold,
        fontSize: assets.fontSizes.labels,
        marginTop: 5
    },
    linearGradient: {
        width: "100%",
        height: 5
    }
});