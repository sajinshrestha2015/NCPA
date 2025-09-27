import React, { useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity, Image } from "react-native";
import PropTypes from "prop-types";
import { COLORS } from "@metlife-one/colors";
import { fontFamily, fontSizes } from "@metlife-one/assets";
import LinearGradient from "react-native-linear-gradient";

//Placeholder Image
import { IconPlaceholder } from "../assets";

const PolicyInfoCard = ({
  customContainerStyle = {},
  onPress = () => __DEV__ && console.log("onPress prop"),
  amount = "amount prop",
  date = "date prop",
  policyName = "policyName prop",
  policyNumber = "policyNumber prop",
  clientName = "clientName prop",
  icon = IconPlaceholder,
  inactive = false,
  pending = false,
}) => {
  const [selected, setSelected] = useState(false);

  const stateCheckBorder =
    inactive === true
      ? [COLORS.mediumgray, COLORS.mediumgray]
      : pending === true
      ? [COLORS.purple, COLORS.purple]
      : [COLORS.dot3, COLORS.blue1];

  return (
    <TouchableOpacity
      style={[styles.containerCard, customContainerStyle]}
      onPress={onPress}
      onPressIn={() => setSelected(true)}
      onPressOut={() => setSelected(false)}
    >
      <LinearGradient
        colors={stateCheckBorder}
        style={styles.linearGradient}
      ></LinearGradient>
      <View
        style={[
          styles.childContainer,
          {
            backgroundColor:
              selected === false ? COLORS.white : COLORS.selected,
            borderColor: selected === false ? null : COLORS.blue2,
            borderTopWidth: selected === false ? null : 2,
            borderRightWidth: selected === false ? null : 2,
            borderBottomWidth: selected === false ? null : 2,
          },
        ]}
      >
        <View
          style={{
            flex: 3,
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <View style={{ justifyContent: "space-between" }}>
            <View>
              <Text style={styles.planName}>{policyName}</Text>
            </View>
            <View>
              <Text style={styles.polilabel}>Policy number</Text>
              <Text style={styles.polino}>{policyNumber}</Text>
            </View>
            <View>
              <Text style={styles.polilabel}>Insured</Text>
              <Text style={styles.client}>{clientName}</Text>
            </View>
          </View>
          <View>
            <Image source={icon} style={{ width: 32, height: 32 }}></Image>
          </View>
        </View>
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <View>
            <Text style={styles.secondary}>See Details</Text>
          </View>
          <View style={{ alignItems: "flex-end" }}>
            {inactive === true ? (
              <>
                <Text style={styles.label}> </Text>
                <Text style={styles.inactive}>Inactive</Text>
              </>
            ) : pending === true ? (
              <>
                <Text style={styles.label}> </Text>
                <Text style={styles.pending}>Pending Reinstatement</Text>
              </>
            ) : (
              <>
                <View>
                  <Text style={styles.label}>Next Premium Payment</Text>
                </View>
                <View style={{ flexDirection: "row" }}>
                  <Text style={styles.label}>({amount}) due on </Text>
                  <Text style={styles.date}>{date}</Text>
                </View>
              </>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

PolicyInfoCard.propTypes = {
  title: PropTypes.string,
  description: PropTypes.any,
  onPress: PropTypes.func,
  range: PropTypes.string,
};

export { PolicyInfoCard };

const styles = StyleSheet.create({
  containerCard: {
    padding: 8,
    display: "flex",
    flexDirection: "row",
  },
  childContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderTopEndRadius: 8,
    borderBottomEndRadius: 8,
    shadowColor: "#0000001A",
    shadowOpacity: 2,
    shadowRadius: 5,
    paddingVertical: 20,
    paddingHorizontal: 15,
    justifyContent: "space-between",
    flexDirection: "column",
  },
  linearGradient: {
    borderBottomLeftRadius: 8,
    borderTopLeftRadius: 8,
    width: 8,
  },
  numOfPolicies: {
    paddingTop: 10,
    fontSize: 19,
    fontFamily: fontFamily.MetLifeCircular.Bold,
    color: COLORS.darkestgray,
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
  date: {
    fontFamily: fontFamily.NotoSans.Bold,
    letterSpacing: 0.24,
    lineHeight: 17,
  },
  planName: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: fontSizes.h3,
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
  polino: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: fontSizes.secondary,
    letterSpacing: 0,
    lineHeight: 19,
    textAlign: "left",
    color: COLORS.darkestgray,
  },
  client: {
    fontFamily: fontFamily.NotoSans.SemiBold,
    fontSize: fontSizes.secondary,
    letterSpacing: 0,
    lineHeight: 19,
  },
  inactive: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: fontSizes.labels,
    letterSpacing: 0.24,
    lineHeight: 17,
  },
  pending: {
    fontSize: fontSizes.labels,
    letterSpacing: 0.24,
    lineHeight: 17,
    textAlign: "right",
    color: COLORS.purple,
    fontFamily: fontFamily.NotoSans.Bold,
  },
});
