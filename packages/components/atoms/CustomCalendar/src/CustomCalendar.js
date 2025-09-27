import React, { useEffect, useState, TouchableNativeFeedback, View, Text } from "react";
import { Calendar } from "react-native-calendars";
import PropTypes from "prop-types";
import moment from "moment";
import dayjs from 'dayjs';

import * as assets from "@metlife-one/assets";
import style from "./CustomCalendar.styles";

/**
 * @function CustomCalendar
 * "isWeekEndsDisabled" props will allow the calendar to disable all the Saturdays and Sundays in the calendar.
 * "customMarkedDate" allows you to pass required dates to markedDate props.
 * @param {boolean} isWeekEndsDisabled
 * @param {object} customMarkedDate
 *
 * @returns {JSX.Element}
 */

 const CustomCalendar = () => {
  const [arr, setArr] = useState([]);
  const [customDate, setCustomDate] = useState(dayjs());
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
      for (let i = dayjs().year(); i > dayjs().year() - 100; i--) {
          setArr((prev) => [...prev, i]);
      }
  }, []);

  return (
      <>
          <Calendar
              render={() => (
                  <TouchableNativeFeedback onPress={() => setIsYearModalVisible(true)}>
                      <View>
                          <Text>
                              {customDate.month() + 1}월 {customDate.year()}
                          </Text>
                      </View>
                  </TouchableNativeFeedback>
              )}
              onPressArrowLeft={() => setCustomDate((prev) => dayjs(prev.format('YYYY-MM-DD')).subtract(1, 'month'))}
              onPressArrowRight={() => setCustomDate((prev) => dayjs(prev.format('YYYY-MM-DD')).add(1, 'month'))}
              initialDate={customDate.format('YYYY-MM-DD')}
              allowSelectionOutOfRange
              current={customDate.format('YYYY-MM-DD').toString()}
              markingType='multi-dot'
              // markedDates={{ [answers[item.id]]: { selected: true } }}
              // onDayPress={({ dateString }) => {
              //     setAnswers({
              //         ...answers,
              //         [item.id]: dateString,
              //     });
              // }}
          />
          {isModalVisible && arr.length > 0 && (
              <View
                  style={{
                      zIndex: 10,
                      position: 'absolute',
                      width: '100%',
                      height: '100%',
                      backgroundColor: 'green',
                  }}
              >
                  <View
                      style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: 40,
                      }}
                  >
                      <View style={{ flex: 7, alignItems: 'center' }}>
                          <Text style={{ fontSize: 20 }}>select Year</Text>
                      </View>
                      <TouchableNativeFeedback onPress={() => setIsModalVisible(false)}>
                          <View
                              style={{
                                  flex: 1,
                                  alignItems: 'center',
                                  justifyContent: 'center',
                              }}
                          ></View>
                      </TouchableNativeFeedback>
                  </View>
                  <ScrollView>
                      <View
                          style={{
                              alignItems: 'center',
                              zIndex: 25,
                              padding: 15,
                              width: '100%',
                              height: '100%',
                          }}
                      >
                          {arr.map((year) => (
                              <TouchableOpacity
                                  key={year}
                                  onPress={() => {
                                      setCustomDate((prev) => dayjs().subtract(dayjs().year() - year, 'years'));
                                      setIsModalVisible(false);
                                  }}
                              >
                                  <View style={{ padding: 20, width: '100%' }}>
                                      <Text style={{ fontSize: 16, fontWeight: 'bold' }}>{year}</Text>
                                  </View>
                              </TouchableOpacity>
                          ))}
                      </View>
                  </ScrollView>
              </View>
          )}
      </>
  );
};

CustomCalendar.propTypes = {
  customMarkedDate: PropTypes.object,
  isWeekEndsDisabled: PropTypes.bool,
};

export default CustomCalendar;
