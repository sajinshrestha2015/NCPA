import { Text, View, TouchableOpacity, Image } from "react-native";
import React from "react";
import PropTypes from "prop-types";

import styles from "./TouchableViewStyles";
import { pdf } from "../assets";

/**
 * @function TouchableView design used  to make item in view clickable
 * @param {Object} props
 * @returns {JSX.Element}
 */

const TouchableView = ({
  customContainerStyle = {},
  label = "label",
  value = "value",
  onPress,
  icon = pdf,
  showIcon = true,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.container, customContainerStyle]}
    >
      <Text style={styles.labelTxt}>{label}</Text>
      <View style={styles.valueView}>
        <View style={styles.valueView1}>
          <Text style={styles.valueTxt}>{value}</Text>
        </View>
        {showIcon && (
          <Image resizeMode="contain" source={icon} style={styles.styleIcon} />
        )}
      </View>
    </TouchableOpacity>
  );
};
TouchableView.propTypes = {
  customContainerStyle: PropTypes.object,
  label: PropTypes.string,
  value: PropTypes.string,
  icom: PropTypes.any,
  showIcon: PropTypes.bool,
  onPress: PropTypes.func,
};

export default TouchableView;
