import React from "react";
import { StyleSheet, View } from "react-native";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

export const Container = ({ containerStyle, children }) => {
  return <View style={[styles.container, containerStyle]}>{children}</View>;
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    marginHorizontal: wp(-4),
    marginTop: wp(-5.3),
    marginBottom: wp(4),
    paddingHorizontal: wp(4),
    paddingTop: wp(5.3),
  },
});
