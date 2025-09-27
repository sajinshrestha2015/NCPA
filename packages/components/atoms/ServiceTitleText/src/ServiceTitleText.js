import React from "react";
import PropTypes from "prop-types";
import { View, Text, StyleSheet } from "react-native";

import { style } from "./ServiceTitleText.styles";
import * as assets from "@metlife-one/assets";
/**
 * @function ServiceTitleText design used to service title listed in the home screen
 * @param {Object} props
 * @returns {JSX.Element}
 */
const ServiceTitleText = ({
  contentContainerStyle = {},
  backgroundColor = assets.secondaryPurplishColor,
  text = "Title",
  titleTxtColor = assets.textDarkColor,
  ...props
}) => {
  return (
    <View style={[style.containerStyle, contentContainerStyle]} {...props}>
      {typeof backgroundColor == "object" ? (
        <View style={[style.iconStyle, { flexDirection: "row" }]}>
          {backgroundColor.map((v, i) => {
            return (
              <View
                key={i}
                style={StyleSheet.flatten([
                  i == 0 && {
                    borderTopLeftRadius: style.iconStyle.borderRadius,
                    borderBottomLeftRadius: style.iconStyle.borderRadius,
                  },
                  i == backgroundColor.length - 1 && {
                    borderTopRightRadius: style.iconStyle.borderRadius,
                    borderBottomRightRadius: style.iconStyle.borderRadius,
                  },
                  { width: style.iconStyle.width / backgroundColor.length },
                  { backgroundColor: v },
                ])}
              />
            );
          })}
        </View>
      ) : (
        <View
          style={StyleSheet.flatten([style.iconStyle, { backgroundColor }])}
        />
      )}

      <Text
        style={[style.textStyle, { color: titleTxtColor }]}
        numberOfLines={2}
      >
        {text}
      </Text>
    </View>
  );
};

ServiceTitleText.propTypes = {
  backgroundColor: PropTypes.any,
  text: PropTypes.string,
};

export default ServiceTitleText;
