import React from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { MetLifeButton } from "@metlife-one/button";
import { appBg, call } from "../../assets";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

export const WriteToUsSuccess = ({ navigation }) => {
  return (
    <View style={{ flex: 1 }}>
      <ImageBackground style={styles.container} source={appBg}>
        <View style={styles.imageSection}>
          <View style={styles.imageContainer}>
            <Image style={styles.image} source={call} />
          </View>
        </View>
        <View style={styles.textSection}>
          <View style={styles.textContainer}>
            <View>
              <Text style={[styles.textDefault, styles.textTitle]}>
                Thank you for your message!
              </Text>
              <Text style={[styles.textDefault, styles.textSubtitle]}>
                Our MetLife’s customer representative will call you in 2
                business days. We look forward to speaking with you soon!
              </Text>
            </View>
            <View>
              <MetLifeButton
                isFullWidth
                variant="secondary-reverse"
                text="Back To Help & Support"
                onPress={() => navigation.navigate("Support")}
              />
              <MetLifeButton
                style={{ marginTop: 10 }}
                isFullWidth
                variant="primary-reverse"
                text="Back To Home"
                onPress={() => navigation.navigate("Home")}
              />
            </View>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  imageSection: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  imageContainer: {
    width: Dimensions.get("screen").width,
    height: 325,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    flex: 0.7,
    resizeMode: "contain",
  },
  textSection: {
    flex: 1,
  },
  textContainer: {
    flex: 1,
    justifyContent: "space-between",
    marginTop: 30,
    marginBottom: 35,
  },
  textDefault: {
    textAlign: "center",
    color: COLORS.white,
  },
  textTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    lineHeight: 30,
  },
  textSubtitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    marginTop: 10,
  },
});
