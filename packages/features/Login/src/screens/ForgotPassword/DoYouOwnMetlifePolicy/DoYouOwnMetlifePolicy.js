import React from "react";
import { View, Text, StyleSheet, Dimensions, Image } from "react-native";
import { MetLifeButton } from "@metlife-one/button";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";
import { policyCustomer } from "../../../../assets/images";

const { width, height } = Dimensions.get("window");

export const DoYouOwnMetlifePolicy = ({ onPressYes, onPressNo }) => {
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.text}>Do you own any MetLife policies?</Text>
        <Image style={styles.image} source={policyCustomer} />
      </View>
      <View style={{ flex: 0.5, justifyContent: "flex-end" }}>
        <View style={styles.buttonContainer}>
          <MetLifeButton
            style={{ width: "48%" }}
            variant="secondary"
            text="No"
            onPress={() => {
              onPressNo();
            }}
          />
          <MetLifeButton
            style={{ width: "48%" }}
            variant="primary"
            text="Yes"
            onPress={() => {
              onPressYes();
            }}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width,
    height: height - 120,
    paddingHorizontal: 16,
  },
  textContainer: {
    flex: 0.5,
    justifyContent: "space-between",
  },
  text: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    lineHeight: 28,
    letterSpacing: -0.25,
    color: COLORS.darkestgray,
    textAlign: "center",
    marginTop: 100,
  },
  image: {
    width: 106,
    height: 128,
    resizeMode: "contain",
    alignSelf: "center",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 35,
  },
});
