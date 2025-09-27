import React, { useState } from "react";
import { TouchableOpacity, Text, View, Image } from "react-native";
import PropTypes from "prop-types";
import moment from "moment";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import Toast from "react-native-toast-message";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CalendarView } from "@metlife-one/calendarview";
import * as assets from "@metlife-one/assets";
import { Modal } from "@metlife-one/modal";

import { calendar } from "../assets";
import { styles } from "./DateSelector.styles";
import { checkCutoffTime, splitDateString } from "./utils/checkCutoffTime";

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const DateSelector = ({
  errMsg = "",
  placeHolder = "Date",
  calendarTitle = "Calendar",
  onDayPress,
  value = "",
  disabled = false,
  schedules = [],
  unavailability = [],
  isWeekEndsDisabled = true,
  currentDate = undefined, //current server time
  timeGap = undefined, //time gap
  disabledCurrentDate = true,
  ...props
}) => {
  const insets = useSafeAreaInsets();
  const [openDateModal, setOpenDateModal] = useState(false);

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

  const handleDayPress = (day) => {
    setOpenDateModal(false);
    onDayPress(day?.dateString || "");
  };

  // to check if two dates are different
  const compareTwoDates = (currentDate) => {
    if (currentDate) {
      const { year, month, day } = splitDateString(currentDate);

      const newServerDate = new Date(year, month, day, 0, 0, 0);

      const newCurrentDate = new Date();
      newCurrentDate.setHours(0);
      newCurrentDate.setMinutes(0);
      newCurrentDate.setSeconds(0);
      newCurrentDate.setMilliseconds(0);

      return newCurrentDate > newServerDate;
    }
    return null;
  };

  const getCustomMarkedDates = () => {
    let selectedDate = value !== "" ? { [value]: { selected: true } } : {};
    let newMarkedDates = {};
    if (Array.isArray(unavailability) && unavailability.length > 0) {
      newMarkedDates = Object.assign(
        {},
        newMarkedDates,
        ...unavailability?.map((dates) => ({ [dates]: { disabled: true } }))
      );
    }

    if (currentDate && compareTwoDates(currentDate)) {
      Toast.show({
        type: "error",
        visibilityTime: 8000,
        text1: "The device date does not match the server date",
      });
    }

    const cutOffDates = checkCutoffTime(currentDate, timeGap);

    return { ...selectedDate, ...newMarkedDates, ...cutOffDates };
  };

  const getDisabledDays = () => {
    if (Array.isArray(schedules) && schedules?.length > 0) {
      const newSchedules = schedules?.map((schedule) => schedule?.day);
      const difference = DAYS.filter((day) => !newSchedules?.includes(day));
      return Array.isArray(difference) ? difference : [];
    } else {
      return [];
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
          style={[styles.DropdownStyle]}
          activeOpacity={0.8}
          onPress={() => setOpenDateModal(true)}
          disabled={disabled}
          testID={
            "dateSelector-date-input-" + (props?.testID ? props?.testID : "")
          }
          accessibilityLabel={
            "dateSelector-date-input-" + (props?.testID ? props?.testID : "")
          }
        >
          <View style={{ flexDirection: "column", paddingBottom: wp(1) }}>
            {value && <Text style={styles.focusedStyle}>{placeHolder}</Text>}

            {value ? (
              <Text style={styles.textStyle}>{`${moment(
                value,
                "YYYY=MM-DD"
              ).format("D")} ${moment(value, "YYYY=MM-DD").format(
                "MMMM"
              )}, ${moment(value, "YYYY=MM-DD").format("YYYY")}`}</Text>
            ) : (
              <Text style={styles.placeHolder}>{placeHolder}</Text>
            )}
          </View>

          <Image style={styles.icon} source={calendar} />
        </TouchableOpacity>
      </View>

      {errMsg && <Text style={styles.error}>{errMsg}</Text>}

      <Modal
        isVisible={openDateModal}
        onPressClose={() => setOpenDateModal(false)}
        onPressBackdrop={() => setOpenDateModal(false)}
        title={calendarTitle}
        customContainerStyle={{
          height: "auto",
          paddingBottom: insets?.bottom || wp(4),
        }}
      >
        <CalendarView
          testID="dateSelector-calendar-input"
          accessibilityLabel="dateSelector-calendar-input"
          isWeekEndsDisabled={isWeekEndsDisabled}
          onDayPress={handleDayPress}
          customMarkedDate={getCustomMarkedDates()}
          current={value || moment().format("YYYY-MM-DD")}
          disabledDays={getDisabledDays()}
          disabledCurrentDate={disabledCurrentDate}
          {...props}
        />
      </Modal>
    </>
  );
};

DateSelector.propTypes = {
  errMsg: PropTypes.string,
  placeHolder: PropTypes.string,
  calendarTitle: PropTypes.string,
  onDayPress: PropTypes.func,
  value: PropTypes.string,
  schedules: PropTypes.array,
  unavailability: PropTypes.array,
  isWeekEndsDisabled: PropTypes.bool,
};

export default DateSelector;
