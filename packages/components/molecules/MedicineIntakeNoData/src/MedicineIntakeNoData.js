import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Text, View, Image, TouchableOpacity } from "react-native";

import styles from "./MedicineIntakeNoDataStyle";
import { MedicineTrack } from "../assets";
import { Button } from "@metlife-one/button";

/**
 * @function MedicineIntakeNoData design is shown in initial screen of medicine reminder screen when user has not added a medicine intake.
 * @param {Object} props
 * @returns {JSX.Element}
 */
const MedicineIntakeNoData = ({ customStyle, onPress }) => {
  return (
    <View style={[styles.main, customStyle]}>
      <Image resizeMode="contain" source={MedicineTrack} style={styles.icon} />
      <Text style={styles.styleTxt}>Track your medicine intake</Text>
      <Text style={styles.styleTxt1}>
        Add a medicine and set a reminder to track your medicine intake.
      </Text>

      <Button
        testID="medicine-add-btn"
        accessibilityLabel="medicine-add-btn"
        text="Add a medicine"
        onPress={onPress}
        primary={true}
        whiteReversed={false}
        style={styles.styleBtn}
      />
    </View>
  );
};

MedicineIntakeNoData.propTypes = {
  customStyle: PropTypes.object,
  onPress: PropTypes.func,
};

export default MedicineIntakeNoData;
