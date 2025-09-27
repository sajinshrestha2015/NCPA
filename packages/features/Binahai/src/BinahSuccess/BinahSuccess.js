import React from "react";
import { Image, ImageBackground, Text, View } from "react-native";
import { MetLifeButton } from "@metlife-one/button";
import { styles } from "./BinahSuccess.styles";
import { appbgv2, success } from "../assets";

export const BinahSuccess = ({ navigation, route }) => {
  const { results, type, lastScanDate } = route.params;
  return (
    <View style={{ flex: 1 }}>
      <ImageBackground style={styles.container} source={appbgv2}>
        <View style={styles.imageSection}>
          <View style={styles.imageContainer}>
            <Image style={styles.image} source={success} />
          </View>
        </View>
        <View style={styles.textSection}>
          <View style={styles.textContainer}>
            <View>
              <Text style={[styles.textDefault, styles.textTitle]}>
                {`Well done - you have \ncompleted your first scan!`}
              </Text>
              <Text style={[styles.textDefault, styles.textSubtitle]}>
                {`Your scan result is ready. Check your health score for today.\nPlease perform at least`}
                <Text style={[styles.textDefaultBold, styles.textSubtitle]}>
                  {` one scan per month `}
                </Text>
                <Text style={[styles.textDefault, styles.textSubtitle]}>
                  {`to keep your Health Risk Assessment license active.`}
                </Text>
              </Text>
            </View>
            <MetLifeButton
              isFullWidth
              variant="primary-reverse"
              text="View My Result"
              onPress={() =>
                navigation.navigate("ScanResult", {
                  results: results,
                  type: type,
                  lastScanDate: lastScanDate,
                })
              }
            />
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};
