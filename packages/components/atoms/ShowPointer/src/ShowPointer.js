import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Text, View, Image, TouchableOpacity } from "react-native";

import styles from "./ShowPointerStyle";

/**
 * @function Show design to show pointer /arrow to point the bar graph.
 * @param {Object} props
 * @returns {JSX.Element}
 */
const ShowPointer = ({ pointerPosition, children }) => {
  return (
    <View style={[{ position: "absolute" }, pointerPosition]}>
      <View style={[styles.triangle]} />
      <View style={[styles.triangle2]} />
    </View>
  );
};

ShowPointer.propTypes = {
  pointerPosition: PropTypes.string,
};

export default ShowPointer;
