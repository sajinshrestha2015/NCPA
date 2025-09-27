import React from "react";
import {
  View,
  Animated,
  Text,
  ImageBackground,
  Image,
  TouchableOpacity,
} from "react-native";

import { HeaderWithGradient } from "@metlife-one/headerwithgradient";

import appBackground from "../assets/background/AppBackground.png";

import backWhite from "../assets/icons/back/BackWhite.png";

import { useNavigation } from "@react-navigation/native";

import styles from "./AnimatedHeader.styles";

import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import { useSafeAreaInsets } from "react-native-safe-area-context";

const AnimatedImageBackground =
  Animated.createAnimatedComponent(ImageBackground);

const AnimatedHeader = ({
  scrolling,
  gradientHeaderTitle = "General Doctor Tele-Consultation",
  styleTitleTxt,
  onBackPress,
}) => {
  const navigation = useNavigation();

  const insets = useSafeAreaInsets();

  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      navigation.navigate("360Health");
    }
  };

  const gradientOpacity = scrolling.interpolate({
    inputRange: [0, 10],
    outputRange: [1, 0],
    extrapolate: "clamp",
  });

  const handleGradientHeader = scrolling.interpolate({
    inputRange: [0, 150],
    outputRange: [0, -150],
    extrapolate: "clamp",
  });

  const translation = scrolling.interpolate({
    inputRange: [0, 5, 10, 15, 20, 25, 30],
    outputRange: [0, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
    extrapolate: "clamp",
  });

  const handleHeader = scrolling.interpolate({
    inputRange: [0, 150],
    outputRange: [0, 0],
    extrapolate: "clamp",
  });

  return (
    <>
      <Animated.View
        style={[
          styles.animatedView,
          {
            opacity: gradientOpacity,
            transform: [{ translateY: handleGradientHeader }],
          },
        ]}
      >
        <HeaderWithGradient
          title={gradientHeaderTitle}
          onBackButtonPress={handleBackPress}
          styleTitleTxt={styleTitleTxt}
        />
      </Animated.View>
      <AnimatedImageBackground
        style={[
          styles.animatedView,
          { opacity: translation, transform: [{ translateY: handleHeader }] },
        ]}
        resizeMode="cover"
        source={appBackground}
      >
        <View style={{ paddingTop: insets?.top || wp(4) }}>
          <View style={styles.flexDirectionRow}>
            <TouchableOpacity
              testID="animatedHeader-back-btn"
              accessibilityLabel="animatedHeader-back-btn"
              style={styles.backButtonStyle}
              onPress={handleBackPress}
            >
              <Image
                testID="headerWithGradient-back-btn"
                accessibilityLabel="headerWithGradient-back-btn"
                source={backWhite}
                style={styles.backIcon}
              />
            </TouchableOpacity>

            <View style={styles.textContainer}>
              <Text numberOfLines={1} style={[styles.titleText, styleTitleTxt]}>
                {gradientHeaderTitle}
              </Text>
            </View>
            <View style={{ flex: 0.2 }} />
          </View>
        </View>
      </AnimatedImageBackground>
    </>
  );
};

export default AnimatedHeader;
