import React from "react";
import {
  View,
  Text,
  Pressable,
  Animated,
  Easing,
  ActivityIndicator,
} from "react-native";
import styles from "./Button.styles";

export const Button = ({
  loading = false,
  onPress = () => {},
  text,
  type = "",
  bgColor,
  fgColor,
  name,
  primary = true,
  whiteReversed = false,
  disabled = false,
  style,
  textStyle,
  ...rest
}) => {
  const offset = new Animated.Value(1);

  return (
    <View>
      {primary ? (
        <Pressable
          onPress={() => {
            onPress();
          }}
          style={({ pressed }) => [
            styles.container,
            bgColor
              ? { backgroundColor: bgColor, borderColor: bgColor }
              : {
                  backgroundColor: pressed
                    ? "#0061A0"
                    : disabled
                    ? "#D9D9D6"
                    : "#007ABC",
                  borderColor: pressed
                    ? "#0061A0"
                    : disabled
                    ? "#D9D9D6"
                    : "#007ABC",
                },
            { borderWidth: 2 }, //Button sizes was not consistent as per whiteReversed props false so added this
            style,
          ]}
          disabled={disabled}
          testID={"PrimaryButton"}
          accessibilityLabel={"PrimaryButton"}
          {...rest}
        >
          {loading ? (
            <ActivityIndicator size="small" color="white"></ActivityIndicator>
          ) : (
            <Animated.View style={{ opacity: offset }}>
              <Text
                style={[
                  styles.text,
                  fgColor
                    ? { color: fgColor }
                    : { color: disabled ? "#75787B" : "#FFFFFF" },
                  textStyle,
                ]}
              >
                {text}
              </Text>
            </Animated.View>
          )}
        </Pressable>
      ) : whiteReversed ? (
        <Pressable
          onPress={() => {
            onPress();
          }}
          style={({ pressed }) => [
            styles.container,
            bgColor
              ? { backgroundColor: bgColor }
              : {
                  backgroundColor: pressed
                    ? "#0061A0"
                    : disabled
                    ? "#D9D9D6"
                    : "#FFFFFF",
                },
            style,
          ]}
          disabled={disabled}
          testID={"WhiteReversed"}
          accessibilityLabel={"WhiteReversed"}
          {...rest}
        >
          {loading ? (
            <ActivityIndicator size="small" color="white"></ActivityIndicator>
          ) : (
            <Animated.View style={{ opacity: offset }}>
              <Text
                style={[
                  styles.text,
                  fgColor
                    ? { color: fgColor }
                    : { color: disabled ? "#75787B" : "#007ABC" },
                  textStyle,
                ]}
              >
                {text}
              </Text>
            </Animated.View>
          )}
        </Pressable>
      ) : (
        <Pressable
          onPress={() => {
            onPress();
          }}
          style={({ pressed }) => [
            styles.container,
            bgColor
              ? { backgroundColor: bgColor }
              : {
                  backgroundColor: pressed
                    ? "#0061A0"
                    : disabled
                    ? "#D9D9D6"
                    : "#FFF",
                  borderColor: "#007ABC",
                  borderWidth: 2,
                },
            style,
          ]}
          disabled={disabled}
          testID={"SecondaryButton"}
          accessibilityLabel={"SecondaryButton"}
          {...rest}
        >
          {loading ? (
            <ActivityIndicator size="small" color="white"></ActivityIndicator>
          ) : (
            <Animated.View style={{ opacity: offset }}>
              <Text
                style={[
                  styles.text,
                  fgColor
                    ? { color: fgColor }
                    : { color: disabled ? "#75787B" : "#007ABC" },
                  textStyle,
                ]}
              >
                {text}
              </Text>
            </Animated.View>
          )}
        </Pressable>
      )}
    </View>
  );
};
