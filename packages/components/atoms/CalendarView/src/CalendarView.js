import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { Calendar } from "react-native-calendars";
import PropTypes from "prop-types";
import moment from "moment";

import * as assets from "@metlife-one/assets";
import style from "./CalendarView.styles";

/**
 * @function CalendarView
 * "isWeekEndsDisabled" props will allow the calendar to disable all the Saturdays and Sundays in the calendar.
 * "customMarkedDate" allows you to pass required dates to markedDate props.
 * @param {boolean} isWeekEndsDisabled
 * @param {object} customMarkedDate
 *
 * @returns {JSX.Element}
 */

const CalendarView = ({
  isWeekEndsDisabled = false,
  customMarkedDate = {},
  disabledDays = [],
  disabledCurrentDate = true,
  ...props
}) => {
  const weekendIndexes = ["Saturday"];

  const [markedDates, setMarkedDates] = useState({});

  function getDisabledDays(month, year) {
    let combined = [...disabledDays, ...weekendIndexes];
    let uniqueDays = [...new Set(combined)];

    let days = isWeekEndsDisabled ? uniqueDays : disabledDays;

    const dates = [];
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      if (days.includes(moment(date).format("dddd"))) {
        dates.push(date);
      }
    }

    let newDates = {};
    dates?.map((itm) => {
      newDates[moment(itm).format("YYYY-MM-DD")] = { disabled: true };
    });
    setMarkedDates(newDates);
  }

  useEffect(() => {
    getDisabledDays(new Date().getMonth(), new Date().getFullYear());
  }, []);

  return (
    <Calendar
      markedDates={{
        ...customMarkedDate,
        ...markedDates,
        ...{
          [moment().format("YYYY-MM-DD")]: {
            disableTouchEvent: disabledCurrentDate,
          },
        },
      }}
      theme={{
        textSectionTitleColor: assets.darkestgray,
        textDisabledColor: assets.neutralDarkerColor,
        arrowColor: assets.activePrimaryDarkColor,
        monthTextColor: assets.activePrimaryDarkColor,
        textMonthFontSize: assets.fontSizes.body,
        textMonthFontWeight: "bold",
        dayTextColor: assets.darkestgray,
        markingType: "multi-period",
        selectedDayBackgroundColor: assets.activePrimaryDarkColor,
        "stylesheet.calendar.header": {
          header: style.header,
        },
        textDayFontFamily: assets.fontFamily.NotoSans.Regular,
      }}
      horizontal={true}
      pagingEnabled={true}
      disableAllTouchEventsForDisabledDays={true}
      onMonthChange={(date) => getDisabledDays(date.month - 1, date.year)}
      minDate={moment().format("YYYY-MM-DD")}
      hideExtraDays={true}
      renderHeader={(date) => (
        <View>
          <Text
            style={[
              assets.fontStyles.link,
              { color: assets.activePrimaryDarkColor },
            ]}
          >
            {moment(date.getMonth() + 1, "MM").format("MMMM")}{" "}
            <Text style={{ color: assets.activePrimaryDarkColor }}>
              {date.getFullYear()}
            </Text>
          </Text>
        </View>
      )}
      {...props}
    />
  );
};

CalendarView.propTypes = {
  customMarkedDate: PropTypes.object,
  isWeekEndsDisabled: PropTypes.bool,
  disabledDays: PropTypes.array,
};

export default CalendarView;
