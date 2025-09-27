import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";
import React, { createContext } from "react";
import { StyleSheet, View, Text } from "react-native";

export const RadioContext = createContext(null);

export const RadioGroup = ({
  value = "",
  isError = false,
  errorMessage = "",
  direction = "row",
  onValueChange = (value = "") => {},
  children,
  style,
}) => (
  <RadioContext.Provider value={{ value, isError, onValueChange }}>
    <View
      style={[
        style,
        styles.container,
        direction === "row" && styles.containerRow,
        direction === "column" && styles.containerColumn,
      ]}
      accessibilityRole="radiogroup"
    >
      {children}
    </View>
    <View style={styles.errorMessageContainer}>
      {isError && errorMessage && (
        <Text style={styles.errorMessage}>{errorMessage}</Text>
      )}
    </View>
  </RadioContext.Provider>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
  },
  containerColumn: {
    flexDirection: "column",
  },
  errorMessageContainer: {
    marginTop: 8,
  },
  errorMessage: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.red,
  },
});
