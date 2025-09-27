import React, { createContext } from "react";
import { StyleSheet, View } from "react-native";

export const CardContext = createContext(null);

export const CardGroup = ({
  value = "",
  isError = false,
  direction = "row",
  onValueChange = (value = "") => {},
  children,
}) => (
  <CardContext.Provider value={{ value, isError, onValueChange }}>
    <View
      style={[
        styles.container,
        direction === "row" && styles.containerRow,
        direction === "column" && styles.containerColumn,
      ]}
      accessibilityRole="checkbox"
    >
      {children}
    </View>
  </CardContext.Provider>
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
});
