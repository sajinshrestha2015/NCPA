import React, { useState, forwardRef } from "react";
import { Text, TextInput, View } from "react-native";
import PropTypes from "prop-types";
import { COLORS } from "@metlife-one/colors/src";
import { styles } from "./DialogBox.styles";

const dialogbox = (
  {
    style,
    value,
    label = "Write a comment or question (Optional)",
    isError,
    errorMessage = "",
    maxLength = 1000,
    onChange = (event) => {},
    onChangeText = (value = "") => {},
    height = 150,
  },
  ref
) => {
  const [count, setCount] = useState(maxLength);
  const [isExceed, setIsExceed] = useState(false);
  return (
    <View style={[style]}>
      <TextInput
        style={[
          styles.input,
          isError && styles.inputError,
          isExceed && styles.inputError,
          { height: height },
        ]}
        ref={ref}
        value={value}
        placeholder={label}
        keyboardType="default"
        multiline
        scrollEnabled
        cursorColor={COLORS.darkestgray}
        onChange={onChange}
        onChangeText={(text) => {
          onChangeText(text);
          setCount(maxLength - text.length);
          if (maxLength - text.length == 0) {
            setIsExceed(true);
          } else {
            setIsExceed(false);
          }
        }}
        maxLength={maxLength}
      />
      {(isError || isExceed) && (
        <Text style={styles.textError}>
          {isError && errorMessage
            ? errorMessage
            : isExceed
            ? "You have reached the Character Limit"
            : null}
        </Text>
      )}

      <Text style={styles.text}>
        {count < maxLength ? `${count}/` : count < 0 ? "0" : null}
        {maxLength} characters left
      </Text>
    </View>
  );
};

export const DialogBox = forwardRef(dialogbox);

DialogBox.propTypes = {
  style: PropTypes.object,
  value: PropTypes.string,
  label: PropTypes.string,
  isError: PropTypes.bool,
  errorMessage: PropTypes.string,
  onChange: PropTypes.func,
  onChangeText: PropTypes.func,
};
