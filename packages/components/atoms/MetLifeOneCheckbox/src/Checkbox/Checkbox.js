import React, { useState, forwardRef } from "react";
import { Image, Pressable, Text, View } from "react-native";
import PropTypes from "prop-types";
import { check } from "../../assets";
import { styles } from "./Checkbox.styles";

const checkbox = (
  {
    value,
    children,
    isChecked = false,
    isDisabled = false,
    isError = false,
    errorMessage = "",
    onCheck = (checked = true) => {},
    onCheckWithValue = (value) => {},
    ...props
  },
  ref
) => {
  const [isPressing, setIsPressing] = useState(false);

  const handlePress = () => {
    onCheck(!isChecked);
    onCheckWithValue(isChecked ? null : value);
  };

  return (
    <>
      <Pressable
        {...props}
        style={styles.container}
        accessibilityRole="checkbox"
        ref={ref}
        disabled={isDisabled}
        onPressIn={() => setIsPressing(true)}
        onPressOut={() => setIsPressing(false)}
        onPress={handlePress}
      >
        <View
          style={[
            styles.checkboxDefault,
            isPressing && styles.checkboxPress,
            isDisabled && styles.checboxDisabled,
            isError && styles.checkboxError,
          ]}
        >
          <View style={styles.checkboxWrapper}>
            {isChecked && <Image style={styles.checkboxImage} source={check} />}
          </View>
        </View>
        {children}
      </Pressable>
      {isError && errorMessage && (
        <Text style={styles.errorText}>{errorMessage}</Text>
      )}
    </>
  );
};

export const Checkbox = forwardRef(checkbox);

Checkbox.propTypes = {
  value: PropTypes.any,
  children: PropTypes.node,
  isChecked: PropTypes.bool,
  isDisabled: PropTypes.bool,
  isError: PropTypes.bool,
  errorMessage: PropTypes.string,
  onCheck: PropTypes.func,
  onCheckWithValue: PropTypes.func,
};
