import React from "react";
import { Image, ImageBackground, Text, View } from "react-native";
import { MetLifeButton } from "@metlife-one/button";
import { appBg, message } from "../../../../assets/images";
import { styles } from "./UpdateMobileNumberSuccess.styles";

export const UpdateMobileNumberSuccess = ({ navigation }) => {
  return (
    <View style={{ flex: 1 }}>
      <ImageBackground style={styles.container} source={appBg}>
        <View style={styles.imageSection}>
          <View style={styles.imageContainer}>
            <Image style={styles.image} source={message} />
          </View>
        </View>
        <View style={styles.textSection}>
          <View style={styles.textContainer}>
            <View>
              <Text style={[styles.textDefault, styles.textTitle]}>
                We will call you within 1 business day.
              </Text>
              <Text style={[styles.textDefault, styles.textSubtitle]}>
                Thank you for you request.
              </Text>
            </View>
            <MetLifeButton
              style={{ width: "48%" }}
              isFullWidth
              variant="primary-reverse"
              text="Done"
              onPress={() => navigation.navigate("Home")}
            />
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};
