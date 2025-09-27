import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import PropTypes from "prop-types";

import * as assets from "@metlife-one/assets";

import styles from "./RadioButtonInVertical.styles";

const RadioButtonInVertical = ({
  RadioInfo = [],
  title = "Text",
  isSelected = false,
  updateSelectedValue,
  isTitle = false,
}) => {
  return (
    <View
      testID="container"
      accessibilityLabel="container"
      style={styles.container}
    >
      {isTitle && (
        <Text
          testID="title"
          accessibilityLabel="title"
          style={[assets?.fontStyles?.h3, { color: assets?.darkestgray }]}
        >
          {title}
        </Text>
      )}

      <View
        testID="wrapper"
        accessibilityLabel="wrapper"
        style={styles.wrapper}
      >
        {RadioInfo.map((val) => (
          <View style={styles.viewStyle}>
            <TouchableOpacity
              onPress={() => updateSelectedValue(val)}
              style={styles.circle}
            >
              {isSelected === val && <View style={styles.innerCircle} />}
            </TouchableOpacity>

            <Text style={styles.contText} numberOfLines={1}>
              {val}
            </Text>
          </View>
        ))}
      </View>

      {/* {!isSelected && (
        <Text testID="err" accessibilityLabel="err" style={styles.errText}>
          A selection is required
        </Text>
      )} */}
    </View>
  );
};

RadioButtonInVertical.propTypes = {
  RadioInfo: PropTypes.array,
  title: PropTypes.string,
  isSelected: PropTypes.bool,
  selectedValue: PropTypes.string,
  updateSelectedValue: PropTypes.func,
  isTitle: PropTypes.bool,
};

export default RadioButtonInVertical;
