import React from "react";
import { StyleSheet, TouchableOpacity, Text, View } from "react-native";
import { fontFamily, fontSizes } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors";

const PremiumCalculatorCTAPhase1 = ({
  premiumPress = () => {
    __DEV__ && console.log("PremiumPress Prop");
  },
  viewPress = () => {
    __DEV__ && console.log("viewPress Prop");
  },
}) => {
  return (
    <View style={styles.contentWrapper}>
      <TouchableOpacity onPress={premiumPress}>
        <Text style={styles.premiumText}>Calculate Premium</Text>
      </TouchableOpacity>
      <Text style={styles.verticalBorderStyle}>|</Text>
      <TouchableOpacity onPress={viewPress}>
        <Text style={styles.viewMoreText}>View More</Text>
      </TouchableOpacity>
    </View>
  );
};

export { PremiumCalculatorCTAPhase1 };

const styles = StyleSheet.create({
  contentWrapper: {
    flexDirection: "row",
    justifyContent: "space-around",
    flex: 1,
  },
  premiumText: {
    fontSize: fontSizes.secondary,
    fontFamily: fontFamily.NotoSans.Bold,
    color: COLORS.blue2,
    letterSpacing: 0,
  },
  verticalBorderStyle: {
    color: COLORS.gray,
    paddingHorizontal: 8,
  },
  viewMoreText: {
    fontSize: fontSizes.secondary,
    fontFamily: fontFamily.NotoSans.Regular,
    color: COLORS.blue2,
    letterSpacing: 0,
  },
});
