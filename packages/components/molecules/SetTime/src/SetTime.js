import React, { useState } from "react";
import PropTypes from "prop-types";
import { Text, View, Image, TouchableOpacity } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import moment from "moment";

import styles from "./SetTimeStyles";

import * as assets from "@metlife-one/assets";
import { clock } from "@metlife-one/timeselector/assets";
import TimePicker from "@metlife-one/timepicker/src/TimePicker";

/**
 * @function TimePicker design to display time.
 * @param {Object} props
 * @returns {JSX.Element}
 */
const SetTime = ({
  errMsg = "",
  placeHolder = "",
  title = "",
  value = "",
  disabled = false,
  onPress,
  ...props
}) => {
  const getBorderBottomColor = () => {
    if (disabled) {
      return assets.neutralDarkestColor;
    }

    if (errMsg) {
      return assets.secondaryBerrishColor;
    } else {
      return assets.activePrimaryDarkColor;
    }
  };

  return (
    <>
      <View
        style={[
          styles.BorderLine,
          { borderBottomColor: getBorderBottomColor() },
        ]}
      >
        <TouchableOpacity
          style={styles.DropdownStyle}
          activeOpacity={0.8}
          onPress={onPress}
          disabled={disabled}
          testID="setTime-dateselector-date-input"
          {...props}
        >
          <View style={{ flexDirection: "column", paddingBottom: wp(1) }}>
            {value && <Text style={styles.focusedStyle}>{placeHolder}</Text>}

            {value ? (
              <Text style={[styles.textStyle, { textTransform: "none" }]}>
                {value}
              </Text>
            ) : (
              <Text style={styles.placeHolder}>{placeHolder}</Text>
            )}
          </View>

          <Image style={styles.icon} source={clock} />
        </TouchableOpacity>

        <View></View>
      </View>
      {errMsg && <Text style={styles.error}>{errMsg}</Text>}
    </>
  );
};

SetTime.propTypes = {
  // onChange: PropTypes.func,
  // setShowDateTime: PropTypes.func,
  // showDateTime: PropTypes.object,
  // onClickCancel: PropTypes.func,
  // onClickDone: PropTypes.func,
};

export default SetTime;
