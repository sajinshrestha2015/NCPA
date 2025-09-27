import React from "react";
import { Image, ImageBackground, Text, View } from "react-native";
import { MetLifeButton } from "@metlife-one/button";
import { appBg, success } from "../../../../assets/images";
import { styles } from "./ForgotPasswordSuccess.styles";

export const ForgotPasswordSuccess = ({ navigation }) => {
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
                {/* <Text style={[styles.textDefault, styles.textSubtitle]}>
                  {`Please log in with your new password`}
                </Text> */}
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
                  text="Confirm"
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
