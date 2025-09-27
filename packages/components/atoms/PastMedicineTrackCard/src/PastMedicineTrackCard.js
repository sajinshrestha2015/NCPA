import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Text, View, Image, TouchableOpacity } from "react-native";

import styles from "./PastMedicineTrackCardStyle";

import { Close, Tick } from "../assets";

/**
 * @function PastMedicineTrackCard design to show past medicine tracker of user.
 * @param {Object} props
 * @returns {JSX.Element}
 */
const PastMedicineTrackCard = ({
  medicineName = "Paracetamol",
  totalDose = "1",
  medReminderStatus = "",
}) => {
  return (
    <>
      <View style={styles.card}>
        <View style={styles.space}>
          <View>
            <Text style={styles.medicineTxt}>{medicineName}</Text>
            <Text style={styles.doseTxt}>Take {totalDose} Dose</Text>
          </View>
          <TouchableOpacity disabled={true}>
            <Image
              resizeMode="contain"
              source={medReminderStatus === "take" ? Tick : Close}
              style={styles.addIcon}
            />
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

PastMedicineTrackCard.propTypes = {
  medicineName: PropTypes.string,
  totalDose: PropTypes.number,
  isTaken: PropTypes.bool,
};

export default PastMedicineTrackCard;
