import React, { useState, useEffect, useRef } from "react";
import { Text, View, Animated } from "react-native";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import { styles } from "./LazyLoaderStyles";

const LazyLoader = () => {
  return (
    <View style={styles.styleBottom}>
      <View style={styles.bottomView}>
        <LazyLoading></LazyLoading>
      </View>
    </View>
  );
};

export const LazyLoading = ({ size = 1 }) => {
  const animations = {
    one: useRef(new Animated.Value(0)).current,
    two: useRef(new Animated.Value(0)).current,
    three: useRef(new Animated.Value(0)).current,
  };

  const onAnimate = (animation, nextAnimation) => {
    Animated.sequence([
      Animated.timing(animation, {
        toValue: -8,
        duration: 300,
        useNativeDriver: true,
      }),

      Animated.timing(animation, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(nextAnimation, 400);
  };

  const onStartAnimate = () => {
    const onThreeAnimation = () => {
      onAnimate(animations.three, () => {
        setTimeout(onStartAnimate, 600);
      });
    };
    const onTwoAnimation = () => {
      onAnimate(animations.two, onThreeAnimation);
    };
    onAnimate(animations.one, onTwoAnimation);
  };
  useEffect(() => {
    onStartAnimate();
  }, []);
  return (
    <View
      style={[
        styles.loaderView,
        {
          width: wp(10 / size),
        },
      ]}
    >
      <Animated.View
        style={[
          styles.dotView,
          {
            transform: [{ translateY: animations.one }],
            backgroundColor: "#2B99E3",
          },
          { width: wp(2.5 / size), height: wp(2.5 / size) },
        ]}
      />
      <Animated.View
        style={[
          styles.dotView,
          {
            transform: [{ translateY: animations.two }],
            backgroundColor: "#0061A0",
          },
          { width: wp(2.5 / size), height: wp(2.5 / size) },
        ]}
      />
      <Animated.View
        style={[
          styles.dotView,
          {
            transform: [{ translateY: animations.three }],
            backgroundColor: "#A4CE4E",
          },
          { width: wp(2.5 / size), height: wp(2.5 / size) },
        ]}
      />
    </View>
  );
};

export default LazyLoader;
