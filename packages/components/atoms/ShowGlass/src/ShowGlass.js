import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import {
  Text,
  View,
  Image,
  TouchableOpacity,
  ImageBackground,
} from "react-native";

import styles from "./ShowGlassStyle";
import { EmptyGlass, FullGlass, PlusCircle } from "../assets";

/**
 * @function Show design to show water is empty or water is filled.
 * @param {Object} props
 * @returns {JSX.Element}
 */
const ShowGlass = ({
  showAddBtn = false,
  isFull = false,
  isSkipped = false,
  onPress,
  ...rest
}) => {
  return (
    <View>
      <TouchableOpacity onPress={onPress} {...rest}>
        <ImageBackground
          resizeMode="contain"
          source={isFull ? FullGlass : EmptyGlass}
          style={[
            styles.glassIcon,
            { tintColor: isSkipped && !isFull ? "lightgrey" : undefined },
          ]}
        >
          {showAddBtn && (
            <Image
              resizeMode="contain"
              source={PlusCircle}
              style={styles.circleImg}
            />
          )}
        </ImageBackground>
      </TouchableOpacity>
    </View>
  );
};

ShowGlass.propTypes = {
  onPress: PropTypes.func,
  showAddBtn: PropTypes.bool,
  isFull: PropTypes.bool,
};

export default ShowGlass;
