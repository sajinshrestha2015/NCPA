import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "@metlife-one/colors";
import { fontFamily, fontSizes } from "@metlife-one/assets";

//Preparing to refactor MyPolicy detail
export const ItemTable = ({ data, title = "" }) => {
  return (
    <View style={styles.flex}>
      <View style={[styles.bottomBorder]}>
        <Text style={styles.title}>{title}</Text>
      </View>
      <View style={styles.table}>
        <Text style={styles.tableLabel}>key</Text>
        <Text style={styles.tableValue}>value</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  flex: {
    display: "flex",
  },
  title: {
    color: COLORS.darkestgray,
    fontSize: fontSizes.h3,
    fontFamily: fontFamily.MetLifeCircular.Bold,
    lineHeight: 24,
    textAlign: "left",
  },
  bottomBorder: {
    borderBottomColor: COLORS.gray,
    borderBottomWidth: 1,
  },
  table: {
    flexDirection: "row",
    paddingVertical: 10,

    flex: 10,
  },
  tableLabel: {
    flex: 3,
    textAlign: "left",
  },
  tableValue: {
    flex: 7,
    textAlign: "left",
  },
});
