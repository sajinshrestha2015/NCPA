import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";

import PropTypes from "prop-types";
import { Alert } from "../assets";
import styles from "./TierServiceStyle";

/**
 * @function TierService design is used to show available health services .
 * @param {Object} props
 * @returns {JSX.Element}
 */

const TierService = ({
  title = "Basic",
  servicesData = ["Ambulance Service", "Visit A Doctor"],
  showCurrentBox = false,
  showBorder = true,
  onPress,
}) => {
  return (
    <View
      style={[
        styles.container,
        showBorder && {
          borderBottomWidth: 1,
        },
      ]}
    >
      <View style={styles.row}>
        <View style={styles.centerRow}>
          <Text style={styles.titleTxt}>{title}</Text>
          <TouchableOpacity
            onPress={onPress}
            hitSlop={{ top: 10, left: 10, bottom: 10, right: 10 }}
          >
            <Image resizeMode="contain" source={Alert} style={styles.icon} />
          </TouchableOpacity>
        </View>

        {showCurrentBox && (
          <View style={styles.box}>
            <Text style={styles.boxTxt}>My current tier</Text>
          </View>
        )}
      </View>
      <View />

      <View>
        {servicesData.map((item, index) => (
          <View key={index} style={styles.dataView}>
            <View style={styles.dot} />
            <Text style={styles.styleTxt}>{item}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};
TierService.propTypes = {
  title: PropTypes.string,
  servicesData: PropTypes.array,
  showCurrentBox: PropTypes.bool,
  showBorder: PropTypes.bool,
};
export default TierService;
