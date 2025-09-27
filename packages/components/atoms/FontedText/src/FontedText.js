import React from "react";
import PropTypes from "prop-types";
import { Text, StyleSheet } from "react-native";

import { COLORS } from "@metlife-one/colors";

const FontedText = ({
  text = "Text",
  fontFamily = "",
  fontSize = 12,
  color = COLORS.darkestgray,
  customTextStyle = {},
  onTextPress = undefined,
  numberOfLines = undefined,
  ...props
}) => {
  return (
    <Text
      style={StyleSheet.flatten([
        fontFamily && {
          fontFamily,
        },
        {
          fontSize,
          color,
        },
        customTextStyle,
      ])}
      onPress={onTextPress}
      numberOfLines={numberOfLines}
      {...props}
    >
      {text}
    </Text>
  );
};

FontedText.propsType = {
  text: PropTypes.string,
  fontFamily: PropTypes.string,
  fontSize: PropTypes.number,
  color: PropTypes.string,
  onTextPress: PropTypes.func,
  numberOfLines: PropTypes.number,
};

export default FontedText;
