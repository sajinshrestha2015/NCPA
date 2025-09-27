import React, { useState, useEffect, useRef, useContext } from "react";
import { Animated, Text, View, StyleSheet, Pressable } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";
import { RadioContext } from "./RadioGroup";
import { handlePress, isChecked } from "./utils";

export const Radio = ({
  value = "",
  label = "",
  status = "",
  onPress = () => {},
}) => {
  const [isPressing, setIsPressing] = useState(false);
  const context = useContext(RadioContext);
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (context.value === value) {
      Animated.timing(scale, {
        toValue: 1,
        duration: 50,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(scale, {
        toValue: 0,
        duration: 30,
        useNativeDriver: true,
      }).start();
    }
  }, [context.value]);

  return (
    <RadioContext.Consumer>
      {(context) => {
        const checked =
          isChecked({
            contextValue: context?.value,
            status,
            value,
          }) === "checked";
        const isError = context?.isError;
        return (
          <View style={styles.container}>
            <Pressable
              style={styles.pressableContainer}
              onPress={(event) =>
                handlePress({
                  onPress: onPress,
                  onValueChange: context?.onValueChange,
                  value,
                  event,
                })
              }
              onPressIn={() => setIsPressing(true)}
              onPressOut={() => setIsPressing(false)}
            >
              <View
                style={[
                  styles.outer,
                  isPressing && styles.outerHover,
                  isError && styles.outerError,
                ]}
              >
                <Animated.View
                  style={[styles.inner, { transform: [{ scale: scale }] }]}
                />
              </View>
              <Text style={styles.label}>{label}</Text>
            </Pressable>
          </View>
        );
      }}
    </RadioContext.Consumer>
  );
};

const styles = StyleSheet.create({
  container: {
    minWidth: "40%",
    marginTop: 10,
  },
  pressableContainer: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
  },
  outer: {
    alignItems: "center",
    justifyContent: "center",
    width: 24,
    height: 24,
    borderWidth: 2,
    borderRadius: 50,
    borderColor: COLORS.darkgray2,
  },
  outerError: {
    borderColor: COLORS.red,
  },
  outerHover: {
    borderColor: COLORS.darkblue,
    borderWidth: 3,
  },
  inner: {
    width: 12,
    height: 12,
    borderRadius: 50,
    backgroundColor: COLORS.darkestgray,
  },
  label: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
    paddingLeft: 8,
  },
});
