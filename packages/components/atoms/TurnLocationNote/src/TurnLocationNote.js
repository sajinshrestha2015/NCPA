import { Text, View, FlatList, Image } from "react-native";
import React from "react";

import styles from "./TurnLocationNoteStyles";
import { alert } from "../assets";

/**
 * @function TurnLocationNote design used  to give alert to turn on location services.
 * @param {Object} props
 * @returns {JSX.Element}
 */

const TurnLocationNote = () => {
  return (
    <View style={styles.cuurentLocView}>
      <Text style={styles.locViewTxt}>Current Location</Text>
      <View style={styles.locViewRow}>
        <Image resizeMode="contain" source={alert} style={styles.styleIcon} />
        <View style={styles.locView}>
          <Text style={styles.locViewTxt1}>
            Turn on
            <Text style={styles.locViewTxt2}>
              {""} Location Services {""}
            </Text>
            to allow MetLife to determine your location to find the nearest
            provider.
          </Text>
        </View>
      </View>
    </View>
  );
};

export default TurnLocationNote;
