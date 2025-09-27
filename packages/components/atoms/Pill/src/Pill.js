import React, { useState } from "react";
import { View, Text, Pressable, Animated, Image } from "react-native";
import style from "./Pill.styles";

const Pill = ({
  onPress,
  text,
  type = "",
  //bgColor,
  //fgColor,
  //name,
  //icon,
  iconType,
  iconPosition,
}) => {
  const [currentType, setCurrentType] = useState("");

  const cancelImg = require("./assets/Cancel.png");
  const filterImg = require("./assets/Filter.png");
  const filterWhiteImg = require("./assets/FilterWhite.png");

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
    if (iconType && iconPosition) {
      if (iconPosition === "right") {
        return "row-reverse";
      } else {
        return "row";
      }
    } else return "row";
  };

  const setStyleType = () => {
    if (type === "retainBg") {
      if (currentType === "") {
        setCurrentType("pressed");
      } else {
        setCurrentType("");
      }
    } else if (type === "hlBorder") {
      if (currentType === "") {
        setCurrentType("selected");
      } else {
        setCurrentType("");
      }
    } else {
      setCurrentType("");
    }
  };

  const onPillPress = () => {
    __DEV__ && console.log("onPillPress");
    if (onPress) {
      onPress();
    }
    setStyleType();
  };

  const getIconforIconType = () => {
    if (iconType === "cancel") {
      return cancelImg;
    } else if (iconType === "filter") {
      if (currentType === "") {
        return filterImg;
      } else {
        return filterWhiteImg;
      }
    } else {
      return "";
    }
  };

  return (
    <Pressable
      onPress={onPillPress}
      style={[
        style.container,
        style[`container_${currentType}`],
        //bgColor ? { backgroundColor: bgColor } : {},
        { flexDirection: getFlexDirection() },
      ]}
      onPressIn={fadeIn}
      onPressOut={fadeOut}
      testID={"pillTestID"}
      accessibilityLabel={"pillTestID"}
    >
      <View>{iconType && <Image source={getIconforIconType()} />}</View>
      <Animated.View style={{ opacity: animated }}>
        <Text
          style={[
            style.text,
            style[`text_${currentType}`],
            //fgColor ? { color: fgColor } : {},
          ]}
        >
          {text}
        </Text>
      </Animated.View>
    </Pressable>
  );
};

export default Pill;
