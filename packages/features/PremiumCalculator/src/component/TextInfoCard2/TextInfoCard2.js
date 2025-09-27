import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { COLORS } from "@metlife-one/colors/src";
import { fontFamily } from "@metlife-one/assets";

export const TextInfoCard2 = ({
  style,
  title = "Title",
  description = "Description",
  coverageAmount = "200,000",
  buttonText = "View More",
  onPressButton = () => {},
}) => {
  return (
    <>
      <View style={style}>
        <View style={[styles.container, styles.shadow]}>
          <LinearGradient
            style={styles.gradientContainer}
            colors={[COLORS.dot3, COLORS.blue1]}
          />
          <View style={[styles.contentContainer]}>
            <View style={styles.textContainer}>
              <Text style={styles.riderTitle}>{title}</Text>
              <Text style={styles.riderDescription}>{description}</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.riderCoverageText}>Coverage Amount:</Text>
              <Text style={styles.riderCoverageNumber}>{coverageAmount}</Text>
            </View>
            <TouchableOpacity onPress={onPressButton}>
              <Text style={styles.buttonText}>{buttonText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  shadow: {
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowColor: COLORS.darkgray,
    elevation: 3,
  },
  container: {
    flexDirection: "row",
  },
  gradientContainer: {
    width: 8,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
  contentContainer: {
    flex: 1,
    paddingVertical: 20,
    paddingHorizontal: 15,
    backgroundColor: COLORS.white,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  textContainer: {
    marginBottom: 10,
  },
  riderTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
  },
  riderDescription: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 14,
    lineHeight: 19,
    color: COLORS.darkestgray,
    marginTop: 5,
  },
  riderCoverageText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.darkgray,
  },
  riderCoverageNumber: {
    fontFamily: fontFamily.NotoSans.SemiBold,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
  },
  buttonText: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 14,
    lineHeight: 24,
    color: COLORS.blue2,
  },
});
