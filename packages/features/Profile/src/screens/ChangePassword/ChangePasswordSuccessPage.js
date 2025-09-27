import React, { useEffect } from "react";
import { BackHandler, Image, ImageBackground, Text, View } from "react-native";
import { MetLifeButton } from "@metlife-one/button";
import { appBg, success } from "../../../assets/images";
import { Dimensions, StyleSheet } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

export const ChangePasswordSuccess = ({ navigation }) => {
  useEffect(() => {
    const bh = BackHandler.addEventListener('hardwareBackPress', () => {
      return navigation.isFocused()
    })
    return () => {
      bh.remove()
    }
  },[])
  return (
    <>
      <View style={{ flex: 1 }}>
        <ImageBackground style={styles.container} source={appBg}>
          <View style={styles.imageSection}>
            <View style={styles.imageContainer}>
              <Image style={styles.image} source={success} />
            </View>
          </View>
          <View style={styles.textSection}>
            <View style={styles.textContainer}>
              <View>
                <Text style={[styles.textDefault, styles.textTitle]}>
                  {`Your account password has been successfully updated!`}
                </Text>
                <Text style={[styles.textDefault, styles.textSubtitle]}>
                  {`Please log in with your new password`}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <MetLifeButton
                  style={{ width: "48%" }}
                  isFullWidth
                  variant="primary-reverse"
                  text="Back to Login"
                  onPress={() => navigation.navigate("Home")}
                />
              </View>
            </View>
          </View>
        </ImageBackground>
      </View>
    </>
  );
};

export const styles = StyleSheet.create({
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
    flex: 1,
    resizeMode: "contain",
  },
  textSection: {
    flex: 1,
  },
  textContainer: {
    flex: 1,
    justifyContent: "space-between",
    marginTop: 45,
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
