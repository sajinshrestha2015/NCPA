import React, { useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";
//based on Redha's EPP Summary component, extracted the estimated section to be a consistent shared component
const PremiumSummaryHeader = ({
  premiumValue = "premiumValue prop",
  policyTerm = "policyTerm prop",
  modeOfPremiumPayment = "modeOfPremiumPayment prop",
}) => {
  return (
    <View style={styles.estimatedContainer}>
      <View>
        <Text
          style={styles.estimatedSmallTitle}
        >{`Your estimated ${modeOfPremiumPayment.replace(
          "ly",
          ""
        )} premium`}</Text>
        <Text style={styles.estimatedNumberLarge}>
          <Text style={styles.estimatedNumberSmall}>Rs. </Text>
          {Number(premiumValue).toLocaleString()}
        </Text>
      </View>
      <View style={[styles.divider, { marginVertical: 10 }]} />
      <View style={{ flexDirection: "row" }}>
        <View style={{ marginRight: 36 }}>
          <Text style={styles.modeTitle}>Mode of Premium Payment</Text>
          <Text style={styles.modeSubtitle}>
            {modeOfPremiumPayment.replace("ly", "")}
          </Text>
        </View>
        <View>
          <Text style={styles.modeTitle}>Policy Term</Text>
          <Text style={styles.modeSubtitle}>{policyTerm} Years</Text>
        </View>
      </View>
    </View>
  );
};

export { PremiumSummaryHeader };

const styles = StyleSheet.create({
  estimatedContainer: {
    paddingHorizontal: 16,
    marginTop: 30,
    marginBottom: 20,
  },
  estimatedSmallTitle: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.darkestgray,
  },
  estimatedNumberSmall: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 25,
    letterSpacing: -0.5,
    color: COLORS.darkestgray,
  },
  estimatedNumberLarge: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 48,
    letterSpacing: -0.96,
    color: COLORS.darkestgray,
  },
  modeTitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.darkgray,
  },
  modeSubtitle: {
    fontFamily: fontFamily.NotoSans.SemiBold,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
  },
  divider: {
    height: 1,
    width: "100%",
    backgroundColor: COLORS.gray,
  },
});
