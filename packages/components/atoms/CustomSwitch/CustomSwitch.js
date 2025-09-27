import React, { memo } from "react";
import { Animated, Easing, Pressable, Text, View } from "react-native";
import styles from "./CustomSwitch.styles";

const CustomSwitch = memo(
  (props) => {
    const animatedValue = new Animated.Value(0);
    const moveToggle = animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [2, 18],
    });

    const {
      isOn,
      onColor,
      offColor,
      style,
      onToggle,
      labelStyle,
      label,
      CustomContainerStyle,
      labelView,
      ...rest
    } = props;
    const color = isOn ? onColor : offColor;

    animatedValue.setValue(isOn ? 0 : 1);

    Animated.timing(animatedValue, {
      toValue: isOn ? 1 : 0,
      duration: 200,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start();

    return (
      <View
        style={[styles.container, CustomContainerStyle]}
        testID={"container"}
        accessibilityLabel={"container"}
      >
        <View style={[labelView]}>
          {!!label && <Text style={[styles.label, labelStyle]}>{label}</Text>}
        </View>

        <Pressable
          onPress={onToggle}
          testID={"switchID"}
          accessibilityLabel={"switchID"}
          {...rest}
        >
          <View
            style={[styles.toggleContainer, style, { backgroundColor: color }]}
          >
            <Animated.View
              style={[
                styles.toggleWheelStyle,
                {
                  marginLeft: moveToggle,
                },
              ]}
            />
          </View>
        </Pressable>
      </View>
    );
  },
  (prevProps, nextProps) => {
    if (prevProps.isOn === nextProps.isOn) {
      return true;
    }
    return false;
  }
);
/* istanbul ignore next */
CustomSwitch.defaultProps = {
  onColor: "#007ABC",
  offColor: "#D9D9D6",
  label: "",
  onToggle: () => {},
  style: {},
  isOn: false,
  labelStyle: {},
  customContainerStyle: {},
};

export default CustomSwitch;
