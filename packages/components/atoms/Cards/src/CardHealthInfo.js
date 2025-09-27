import React, { useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity, Image } from "react-native";
import PropTypes from "prop-types";
import { COLORS } from "@metlife-one/colors";
import { fontFamily, fontSizes } from "@metlife-one/assets";
import LinearGradient from "react-native-linear-gradient";

//Placeholder Image
import { IconPlaceholder, Info } from "../assets";

const CardHealthInfo = ({
  customContainerStyle = {},
  onInfoPress = () => __DEV__ && console.log("onPress prop"),
  title = "Oxygen Saturation",
  icon = IconPlaceholder,
  color = [COLORS.berry, COLORS.berry],
  isBloodPressure = false,
  systolic = "-",
  diastolic = "-",
  unit = "",
  value = "21",
}) => {
  return (
    <View style={[styles.containerCard, customContainerStyle]}>
      <View style={[styles.childContainer]}>
        <View style={[styles.colorAndContent]}>
          <LinearGradient
            colors={color}
            style={styles.linearGradient}
          ></LinearGradient>
          <View
            style={{
              padding: 5,
              justifyContent: "space-between",
              marginTop: 5,
            }}
          >
            <View
              style={{
                flexDirection: "row",
              }}
            >
              <View>
                <Image
                  source={icon}
                  style={{ width: 24, height: 24, marginEnd: 5 }}
                ></Image>
              </View>
              <View>
                <Text style={styles.planName}>{title}</Text>
              </View>
              <TouchableOpacity onPress={onInfoPress}>
                <Image
                  source={Info}
                  style={{
                    width: 20,
                    height: 20,
                    marginStart: 5,
                    marginTop: 2,
                  }}
                ></Image>
              </TouchableOpacity>
            </View>
            {isBloodPressure == true ? (
              <View
                style={{
                  width: "70%",
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  paddingVertical: 10,
                }}
              >
                <View>
                  <Text style={styles.polilabel}>Systolic</Text>
                  <Text style={[styles.value]}>
                    <Text style={{ fontWeight: "bold", fontSize: 19 }}>
                      {systolic + " "}
                    </Text>
                    {unit}
                  </Text>
                </View>
                <View>
                  <Text style={styles.polilabel}>Diastolic</Text>
                  <Text style={styles.value}>
                    <Text style={{ fontWeight: "bold", fontSize: 19 }}>
                      {diastolic + " "}
                    </Text>
                    {unit}
                  </Text>
                </View>
              </View>
            ) : (
              <View style={{ paddingBottom: 10 }}>
                <Text style={[styles.value]}>
                  <Text style={{ fontWeight: "bold", fontSize: 19 }}>
                    {value + " "}
                  </Text>
                  {unit}
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

CardHealthInfo.propTypes = {
  title: PropTypes.string,
  description: PropTypes.any,
  onPress: PropTypes.func,
  range: PropTypes.string,
};

export { CardHealthInfo };

const styles = StyleSheet.create({
  containerCard: {
    paddingVertical: 7.5,
    display: "flex",
    flexDirection: "row",
  },
  childContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 8,
    shadowColor: "#0000001A",
    shadowOpacity: 2,
    shadowRadius: 15,
    elevation: 3,
    // paddingVertical: 20,
    // paddingHorizontal: 15,
    justifyContent: "space-between",
    flexDirection: "column",
    height: 113,
  },
  colorAndContent: {
    display: "flex",
    flexDirection: "row",
    height: "100%",
  },
  linearGradient: {
    borderRadius: 8,
    width: 6,
    margin: 5,
  },
  secondary: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: fontSizes.secondary,
    letterSpacing: 0,
    lineHeight: 19,
    textAlign: "left",
    color: COLORS.blue2,
  },
  label: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: fontSizes.labels,
    letterSpacing: 0.24,
    lineHeight: 17,
    textAlign: "right",
  },
  planName: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: fontSizes.h4,
    letterSpacing: 0,
    lineHeight: 24,
    color: COLORS.darkestgray,
  },
  polilabel: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: fontSizes.labels,
    letterSpacing: 0.24,
    lineHeight: 17,
    textAlign: "left",
    color: COLORS.darkgray2,
  },
  value: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: fontSizes.secondary,
    letterSpacing: 0,
    lineHeight: 21,
    textAlign: "left",
    color: COLORS.darkestgray,
  },
});
