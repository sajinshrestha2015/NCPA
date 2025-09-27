import React from "react";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Linking,
} from "react-native";
import { Modal } from "@metlife-one/modal";
import { MetLifeButton } from "@metlife-one/button";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

const { width, height } = Dimensions.get("window");

export const NeedHelp = ({
  isVisible,
  onPressClose,
  onPressBackdrop,
  onPressForgotPassword,
}) => {
  return (
    <>
      <Modal
        height={"100%"}
        isVisible={isVisible}
        onPressClose={onPressClose}
        onPressBackdrop={onPressBackdrop}
        title="Help"
      >
        <ScrollView
          horizontal
          scrollEnabled={false}
          pagingEnabled={true}
          showsHorizontalScrollIndicator={false}
          bounces={false}
        >
          <View style={styles.container}>
            {/* Top Section */}
            <View style={{ marginTop: 20 }}>
              <Text style={[styles.title]}>Forgot Username or Password?</Text>
              <Text style={[styles.subtitle, { marginBottom: 15 }]}>
                We can help! Here are 2 ways you can retrieve your username or
                change password.
              </Text>
              <TouchableOpacity
                style={[styles.button, { marginBottom: 5 }]}
                onPress={() => Linking.openURL("tel:+97715970166")}
              >
                <Text style={styles.buttonText}>
                  Call MetLife to retrieve your Username
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.button}
                onPress={onPressForgotPassword}
              >
                <Text style={styles.buttonText}>Forgot password</Text>
              </TouchableOpacity>
            </View>

            {/* Bototm Section */}
            <View style={{ marginTop: 25 }}>
              <Text style={styles.title}>How to Sign in with Face ID?</Text>
              <Text style={[styles.subtitle, { marginBottom: 20 }]}>
                1. Launch Settings, tap Face ID and Passcode and enter your
                passcode to access the settings for other functions.
              </Text>
              <Text style={[styles.subtitle, { marginBottom: 20 }]}>
                2. Turn on the switch for the MetLife app to enable Face ID
                login.
              </Text>
              <MetLifeButton
                variant="secondary"
                text="Contact Customer Support"
                onPress={() => Linking.openURL("tel:+97715970166")}
              />
            </View>
          </View>
        </ScrollView>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    width,
    height: height - 120,
    paddingHorizontal: 16,
  },
  title: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    lineHeight: 24,
    color: COLORS.darkestgray,
    marginBottom: 20,
  },
  subtitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
  },
  button: {
    paddingVertical: 5,
    alignSelf: "flex-start",
  },
  buttonText: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 14,
    lineHeight: 19,
    color: COLORS.blue2,
  },
});
