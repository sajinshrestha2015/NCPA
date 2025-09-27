import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Text, View, Image, TouchableOpacity } from "react-native";

import styles from "./ShowCounterStyle";
import { Add, AddDisable, Minus, MinusDisable } from "../assets";

/**
 * @function ShowCounter design to add and remove number of items.
 * @param {Object} props
 * @returns {JSX.Element}
 */
const ShowCounter = ({ title = "", counter = 1, totalLimit, setValue }) => {
  return (
    <View style={styles.spaceView}>
      <Text style={styles.styleTxt}>{title}</Text>

      <View>
        <View style={styles.row}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              if (counter >= 2) {
                setValue(counter - 1, '-');
              }
            }}
          >
            <Image
              resizeMode="contain"
              source={counter >= 2 ? Minus : MinusDisable}
              style={styles.icon}
            />
          </TouchableOpacity>
          <View style={styles.valueView}>
            <Text style={styles.valueTxt}>{counter}</Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              if (counter <= totalLimit) {
                setValue(counter + 1, '+');
              }
            }}
          >
            <Image
              resizeMode="contain"
              source={counter <= totalLimit ? Add : AddDisable}
              style={styles.icon}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

ShowCounter.propTypes = {
  title: PropTypes.string,
  counter: PropTypes.number,
  totalLimit: PropTypes.number,
  setValue: PropTypes.func,
};

export default ShowCounter;
