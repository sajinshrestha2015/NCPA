import React, { useState, useEffect, useRef, useContext } from "react";
import { Animated, Text, View, StyleSheet, Pressable } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors";
import { RadioContext } from "./RadioGroup";
import { handlePress, isChecked } from "./utils";
import LinearGradient from "react-native-linear-gradient";

export const RadioCard = ({
  value = "",
  status = "",
  onPress = () => {},
  children,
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
          <View
            style={[
              styles.container,
              styles.shadow,
              {
                flexDirection: "row",
              },
            ]}
          >
            <LinearGradient
              style={styles.gradientContainer}
              colors={[COLORS.dot3, COLORS.blue1]}
            />

            <Pressable
              style={[
                styles.pressableContainer,
                styles.contentContainer,
                {
                  borderColor: checked === true ? COLORS.blue2 : COLORS.white,
                  borderTopWidth: 2,
                  borderRightWidth: 2,
                  borderBottomWidth: 2,
                  backgroundColor:
                    checked === true ? COLORS.selected : COLORS.white,
                },
              ]}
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
              <View
                style={{
                  paddingHorizontal: 15,
                }}
              >
                {children}
              </View>
            </Pressable>
          </View>
        );
      }}
    </RadioContext.Consumer>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
  pressableContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    alignSelf: "flex-start",
    paddingVertical: 20,
    paddingHorizontal: 15,
    flex: 1,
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
  gradientContainer: {
    width: 8,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
  shadow: {
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowColor: COLORS.darkgray,
    elevation: 3,
  },
  contentContainer: {
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    height: "100%",
  },
});
