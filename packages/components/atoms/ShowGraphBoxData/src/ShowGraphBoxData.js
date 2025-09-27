import React, { useEffect, useState } from "react";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import PropTypes from "prop-types";
import { Text, View, Image, TouchableOpacity } from "react-native";

import styles from "./ShowGraphBoxDataStyle";
import { Close } from "../assets";
import * as assets from "@metlife-one/assets";
import moment from "moment";
/**
 * @function ShowGraphBoxData design to display water consumed in defined time and date interval.
 * @param {Object} props
 * @returns {JSX.Element}
 */
const ShowGraphBoxData = ({
  waterIntakeValue = "500",
  closeHandler,
  dateArray = [],
  showCloseIcon = true,
  date = false,
  consumedGoal = 90,
  totalGoal = 100,
  dateInterval = false,
  totalWaterIntakeValue = 0,
  gap = "Weekly",
}) => {
  return (
    <View>
      <View style={styles.boxSpace}>
        <View>
          <Text style={styles.intakeTxt}>
            Water Intake
            <Text style={styles.intakeNum}>
              {""} {parseFloat(totalWaterIntakeValue).toFixed()}
              <Text style={styles.intakeNum1}>{""} ml</Text>
            </Text>
          </Text>
        </View>
        {showCloseIcon && (
          <TouchableOpacity
            testID="details-cross-close-btn"
            accessibilityLabel="details-cross-close-btn"
            onPress={closeHandler}
          >
            <Image
              resizeMode="contain"
              source={Close}
              style={styles.closeIcon}
            />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.barView}>
        <View
          style={[
            {
              width: ` ${
                (waterIntakeValue / totalGoal) * 100 >= 100
                  ? 100
                  : ((waterIntakeValue / totalGoal) * 100).toFixed()
              }%`,
              backgroundColor:
                (waterIntakeValue / totalGoal) * 100 >= 100
                  ? assets.secondaryTealishColor
                  : assets.secondaryBerrishColor,
            },
            styles.barView1,
          ]}
        />
      </View>

      <Text style={styles.percentTxt}>
        {(waterIntakeValue / totalGoal) * 100 >= 100
          ? 100
          : ((waterIntakeValue / totalGoal) * 100).toFixed()}
        % of {gap} Goal
      </Text>

      <View>
        <View style={styles.dateSpace}>
          <Text style={styles.datetime}>
            {gap != "Daily" ? "Date" : "Time"}
          </Text>
          <Text style={styles.totalTxt}>
            {gap != "Monthly"
              ? gap != "Weekly"
                ? "Total Intake"
                : "Intake / Day"
              : "AVG. Intake / Day"}
          </Text>
        </View>

        <View>
          {dateArray.map((item, index) => (
            <View style={styles.showView}>
              {dateInterval ? (
                <Text style={styles.showTime}>
                  {item.fromDate} - {item.toDate}
                </Text>
              ) : (
                <Text style={styles.showTime}>
                  {date ? item.date : item.time}
                </Text>
              )}
              <Text style={styles.showml}>
                {gap != "Monthly"
                  ? item.ml
                  : parseFloat(
                      item.ml /
                        (moment(item.toDate, "DD MMM, YYYY").diff(
                          moment(item.fromDate, "DD MMM, YYYY"),
                          "days"
                        ) +
                          1)
                    ).toFixed(0)}{" "}
                ml
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

ShowGraphBoxData.propTypes = {
  waterIntakeValue: PropTypes.number,
  closeHandler: PropTypes.func,
  dateArray: PropTypes.array,
  showCloseIcon: PropTypes.bool,
  date: PropTypes.bool,
  consumedGoal: PropTypes.number,
  totalGoal: PropTypes.number,
  dateInterval: PropTypes.bool,
};

export default ShowGraphBoxData;
