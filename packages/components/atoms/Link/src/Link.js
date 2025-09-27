import React from "react";
import { View, Text, Pressable, Animated } from "react-native";
import style from "./Link.styles";

const Link = ({
  onPress,
  text,
  type = "",
  bgColor,
  fgColor,
  name,
  icon,
  iconPosition,
  textStyle,
}) => {
  const animated = new Animated.Value(1);
  const fadeIn = () => {
    Animated.timing(animated, {
      toValue: 0.1,
      duration: 100,
      useNativeDriver: true,
    }).start();
  };

  const fadeOut = () => {
    Animated.timing(animated, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const getFlexDirection = () => {
    if (iconPosition === "right") {
      return "row-reverse";
    } else {
      return "row";
    }
  };

  return (
    <Pressable
      onPress={onPress}
      style={[
        style.container,
        style[`container_${type}`],
        bgColor ? { backgroundColor: bgColor } : {},
      ]}
      onPressIn={fadeIn}
      onPressOut={fadeOut}
    >
      <Animated.View
        style={{ opacity: animated, flexDirection: getFlexDirection() }}
      >
        {icon && <Text style={{ marginHorizontal: 5 }}>$</Text>}
        <Text
          n
          style={[
            style.text,
            style[`text_${type}`],
            fgColor ? { color: fgColor } : {},
            textStyle
          ]}
        >
          {text}
        </Text>
      </Animated.View>
    </Pressable>
  );
};

export default Link;
