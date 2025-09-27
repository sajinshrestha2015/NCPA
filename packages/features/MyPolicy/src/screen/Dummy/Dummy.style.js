import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";
import * as assets from "@metlife-one/assets";
const { height } = Dimensions.get("window");

export default styles = StyleSheet.create({
    bodyContainer: {
        padding: 10,
        height: "100%",
    },
    cardContainer: {
        backgroundColor: COLORS.white,
        borderRadius: 8,
        shadowColor: "#0000001A",
        shadowOpacity: 2,
        margin: 5,
        padding: 15
    },
    iconRow: {
        display: "flex",
        flexDirection: "row",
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
    label: {
        fontSize: assets.fontSizes.labels,
        color: COLORS.darkgray2,
        fontFamily: assets.fontFamily.NotoSans.Regular
    },
    value: {
        fontSize: assets.fontSizes.secondary,
        color: COLORS.darkestgray,
        fontFamily: assets.fontFamily.NotoSans.SemiBold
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
        flex: 2,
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
    }
});