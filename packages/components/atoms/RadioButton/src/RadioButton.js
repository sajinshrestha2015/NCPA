import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import PropTypes from "prop-types";

import * as assets from "@metlife-one/assets";

import styles from "./RadioButton.styles";

const RadioButton = ({
  RadioInfo = ["hello"],
  title = "Text",
  isSelected = false,
  selectedValue = "",
  updateSelectedValue,
}) => {
  return (
    <View
      testID="container"
      accessibilityLabel="container"
      style={styles.container}
    >
      <Text
        testID="title"
        accessibilityLabel="title"
        style={[assets?.fontStyles?.h3, { color: assets?.darkestgray }]}
      >
        {title}
      </Text>

      <View
        testID="wrapper"
        accessibilityLabel="wrapper"
        style={styles.wrapper}
      >
        {RadioInfo.map((val) => (
          <View key={val} style={styles.contentWrapper}>
            <TouchableOpacity
              style={[!isSelected ? styles.outterErr : styles.outter]}
              onPress={() => {
                updateSelectedValue(val);
              }}
              testID={`ButtonID-${val}`}
              accessibilityLabel={`ButtonID-${val}`}
            >
              {selectedValue === val && <View style={styles.inner} />}
            </TouchableOpacity>

            <Text style={styles.contText} numberOfLines={1}>
              {val}
            </Text>
          </View>
        ))}
      </View>

      {!isSelected && (
        <Text testID="err" accessibilityLabel="err" style={styles.errText}>
          A selection is required
        </Text>
      )}
    </View>
  );
};

RadioButton.propTypes = {
  RadioInfo: PropTypes.array,
  title: PropTypes.string,
  isSelected: PropTypes.bool,
  selectedValue: PropTypes.string,
  updateSelectedValue: PropTypes.func,
};

export default RadioButton;
