import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "@metlife-one/colors";
import * as assets from "@metlife-one/assets";
const { height, width } = Dimensions.get("window");

export default styles = StyleSheet.create({
    container: {
        height: height,
        
    },
    bgimage: {
        height: height
    },
    textContainer: { 
        margin: 20,
        justifyContent: "center"
    },
    titleText: {
        color: COLORS.white,
        fontFamily: assets.fontFamily.MetLifeCircular.Bold,
        fontSize: assets.fontSizes.h2,
        textAlign: "center",
        lineHeight: 30
    },
    descText: {        
        color: COLORS.white,
        fontFamily: assets.fontFamily.NotoSans.Regular,
        fontSize: assets.fontSizes.body,
        textAlign: "center",
        lineHeight: 23,
        paddingTop: (height - width) * 0.02
    },
    buttonContainer: {
        margin: 20,
        paddingTop: (height - width) * 0.27
    },
    image: {
        width: 375,
        height: 325,
        marginVertical: (height - width) * 0.12
        
    }
});