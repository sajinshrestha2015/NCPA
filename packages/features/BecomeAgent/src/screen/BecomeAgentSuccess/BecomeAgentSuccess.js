import React from "react";
import { Image, ImageBackground, Text, View } from "react-native";
import { MetLifeButton } from "@metlife-one/button";
import { styles } from "./BecomeAgentSuccess.styles";

export const BecomeAgentSuccess = ({ navigation, route }) => {
  const { from } = route?.params;
  return (
    <View style={{ flex: 1 }}>
      <ImageBackground
        style={styles.container}
        source={require("../../../assets/image/app-bg-v2.png")}
      >
        <View style={styles.imageSection}>
          <View style={styles.imageContainer}>
            <Image
              style={styles.image}
              source={require("../../../assets/image/call.png")}
            />
          </View>
        </View>
        <View style={styles.textSection}>
          <View style={styles.textContainer}>
            <View>
              <Text style={[styles.textDefault, styles.textTitle]}>
                {`We will call you within\n2 business days.`}
              </Text>
              <Text style={[styles.textDefault, styles.textSubtitle]}>
                {`Thank you for your interest.\nWe’re excited to have you on board!`}
              </Text>
            </View>
            <MetLifeButton
              isFullWidth
              variant="primary-reverse"
              text="Done"
              onPress={() =>
                from === "Binah"
                  ? navigation.navigate("BinahLanding")
                  : navigation.navigate("Home")
              }
            />
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};
