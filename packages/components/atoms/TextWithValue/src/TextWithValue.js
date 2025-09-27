import React from "react";
import PropTypes from "prop-types";
import { View, Text } from "react-native";

import * as assets from "@metlife-one/assets";
import { thousandsSeparatorDigit } from "@metlife-one/helper";

import styles from "./TextWithValue.styles";

const TextWithValue = ({
  title = "Title",
  value = 0,
  titleStyle = {},
  valueStyle = {},
}) => {
  return (
    <View style={styles.textContainer}>
      <Text style={[styles.titleText, titleStyle]}>{title}</Text>
      <Text style={[styles.valueText, valueStyle]}>
        <Text
          style={[
            styles.valueText,
            { fontFamily: assets.fontFamily.NotoSans.Regular },
            valueStyle,
          ]}
        >
          Rs.
        </Text>{" "}
        {thousandsSeparatorDigit(value)}
      </Text>
    </View>
  );
};

TextWithValue.propTypes = {
  title: PropTypes.string,
  value: PropTypes.any,
  titleStyle: PropTypes.object,
  valueStyle: PropTypes.object,
};

export default TextWithValue;
