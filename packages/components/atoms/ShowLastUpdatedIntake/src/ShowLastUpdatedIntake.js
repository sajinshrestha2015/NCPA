import React, { useEffect, useState } from "react";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import PropTypes from "prop-types";
import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";

import styles from "./ShowLastUpdatedIntakeStyle";

import * as assets from "@metlife-one/assets";
import { Drop } from "../assets";

/**
 * @function ShowLastUpdatedIntake design to show last updated time/date interval of water intake.
 * @param {Object} props
 * @returns {JSX.Element}
 */
const ShowLastUpdatedIntake = ({
  from = "26 Dec 2022",
  to = false,
  lastupdatedTime = false,
  averageIntake = "1,600",
  lineBgColor = assets.secondaryTealishColor,
  customstyle,
  subtitle = "Total Intake",
  achievedGoal = false,
}) => {
  return (
    <View style={[styles.container, customstyle]}>
      {lastupdatedTime && (
        <View style={styles.spacing}>
          <View style={styles.row}>
            <Image resizeMode="contain" source={Drop} style={styles.dropIcon} />
            <Text style={styles.dateTxt}>
              {from}
              {to && ` - ${to}`}
            </Text>
          </View>
          <View style={styles.flex}>
            <Text style={styles.timeTxt}>Last updated {lastupdatedTime}</Text>
          </View>
        </View>
      )}

      <View style={styles.rowAlign}>
        <View
          style={[
            styles.line,
            {
              backgroundColor: achievedGoal
                ? lineBgColor
                : assets.secondaryBerrishColor,
            },
          ]}
        />

        <View>
          <Text style={styles.mlValue}>
            {averageIntake}
            <Text style={styles.ml}>{""} ml</Text>
          </Text>
          <Text style={styles.intake}>{subtitle}</Text>
        </View>
      </View>
    </View>
  );
};

ShowLastUpdatedIntake.propTypes = {
  from: PropTypes.string,
  to: PropTypes.string,
  lastupdatedTime: PropTypes.string,
  averageIntake: PropTypes.string,
  lineBgColor: PropTypes.string,
  customstyle: PropTypes.object,
};

export default ShowLastUpdatedIntake;
