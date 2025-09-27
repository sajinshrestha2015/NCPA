import React from "react";
import { StyleSheet, View, Text } from "react-native";
import { COLORS } from "@metlife-one/colors";
import { fontFamily } from "@metlife-one/assets";

export const Title = () => {
  return (
    <View>
      <Text style={styles.title}>Hello!</Text>
      <Text style={styles.title}>We're here to help you</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    color: COLORS.darkestgray,
    lineHeight: 30,
  },
});
