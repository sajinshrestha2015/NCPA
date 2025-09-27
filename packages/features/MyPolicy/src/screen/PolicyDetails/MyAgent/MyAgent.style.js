import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";
import * as assets from "@metlife-one/assets";
const { height } = Dimensions.get("window");

export default styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.white,
        padding: 20
        // padding: 10,
        // height: "100%",
    },
    paynowBox: {
        backgroundColor: COLORS.lightgray,
        padding: 20,
        borderRadius: 6,
        display: "flex",
        flexDirection: "row"
    },
    icon: {
        width: 20,
        height: 20,
        margin: 5,
        marginStart: 2
    },
    text: {
        paddingLeft: 10,
        paddingRight: 5
    },
    normalText: {
        fontFamily: assets.fontFamily.NotoSans.Regular,
        fontSize: assets.fontSizes.secondary,
        color: COLORS.darkestgray
    },
    boldText: {
        fontFamily: assets.fontFamily.NotoSans.Bold,
        fontSize: assets.fontSizes.secondary,
        color: COLORS.darkestgray
    },
    topLine: {
        borderTopColor: COLORS.gray,
        borderTopWidth: 1,
    },
    dataRow: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        paddingTop: 5,
        paddingBottom: 5
    },
    iconRow: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between"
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
    title: {
        fontSize: assets.fontSizes.h3,
        fontFamily: assets.fontFamily.MetLifeCircular.Bold,
        color: COLORS.darkestgray,
        marginTop: 15,
        paddingBottom: 5
    },
    desc: {
        fontFamily: assets.fontFamily.NotoSans.SemiBold,
        fontSize: assets.fontSizes.secondary,
        color: COLORS.darkestgray
    },
    label: {
        fontSize: assets.fontSizes.labels,
        color: COLORS.darkgray2,
        fontFamily: assets.fontFamily.NotoSans.Regular,
        flex: 1,
        paddingTop: 5,
        marginEnd: 5,
        paddingEnd: 10
    },
    value: {
        fontSize: assets.fontSizes.body,
        color: COLORS.darkestgray,
        fontFamily: assets.fontFamily.NotoSans.SemiBold,
        flex: 1
    },
    value2: {
        fontSize: assets.fontSizes.body,
        color: COLORS.darkestgray,
        fontFamily: assets.fontFamily.NotoSans.SemiBold,
        flex: 3.8
    },
    link: {
        fontSize: assets.fontSizes.h4,
        fontFamily: assets.fontFamily.NotoSans.Bold,
        color: COLORS.blue2,
        flex: 3.8,
        paddingTop: 5,
        textAlign: "left"
    },
    address: {
        fontSize: assets.fontSizes.secondary,
        fontFamily: assets.fontFamily.NotoSans.Bold,
        color: COLORS.blue2,
        paddingTop: 5,
        textAlign: "left"
    },
    flexRow: {
        display: "flex",
        flexDirection: "row"
    },
    column: {
        width: 150,
        marginStart: 20
    }
});