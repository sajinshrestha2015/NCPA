import React from "react";
import PropTypes from "prop-types";
import { Text, View, TouchableOpacity, Modal, Platform } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

import styles from "./TimePickerStyle";

/**
 * @function TimePicker design to display time.
 * @param {Object} props
 * @returns {JSX.Element}
 */

const TimePicker = ({
  onChange = () => {},
  onClickCancel = () => {},
  onClickDone = () => {},
  showDateTime = false,
  onPress = () => {},
  time = new Date(),
  onTimeArrayChange = () => {},
  onCloseTimePicker = () => {},
  onCancelTimePicker = () => {},
  array = false,
  negativeButtonLabel = "Cancel",
  ...props
}) => {
  const handleTimeChange = (event, date) => {
    // if (array) {
    onTimeArrayChange(event, date);
    // }
  };

  return (
    <>
      {Platform.OS === "android" ? (
        <DateTimePicker
          negativeButtonLabel={negativeButtonLabel}
          //timeZoneOffsetInMinutes={3600}
          value={time}
          mode="time"
          is24Hour={false}
          display="spinner"
          onChange={handleTimeChange}
          //  positiveButtonLabel="Delete"
          // negativeButtonLabel="Delete"
          textColor="#000"
          {...props}
          testID={"dateTimePicker-" + (props?.testID ? props?.testID : "")}
          accessibilityLabel={
            "dateTimePicker-" + (props?.testID ? props?.testID : "")
          }
        />
      ) : (
        <Modal
          animationType="fade"
          transparent={true}
          visible={showDateTime}
          {...props}
          testID={"TimePickerModal-" + (props?.testID ? props?.testID : "")}
          accessibilityLabel={
            "TimePickerModal-" + (props?.testID ? props?.testID : "")
          }
        >
          <TouchableOpacity style={styles.modalView} onPress={onPress}>
            <View style={styles.whiteView}>
              <View style={styles.row}>
                <TouchableOpacity
                  testID={
                    "TimePickerModal-" +
                    (props?.testID ? props?.testID : "") +
                    "-cancel"
                  }
                  accessibilityLabel={
                    "TimePickerModal-" +
                    (props?.testID ? props?.testID : "") +
                    "-cancel"
                  }
                  onPress={onCloseTimePicker}
                >
                  <Text style={styles.cancelTxt}>Cancel</Text>
                </TouchableOpacity>

                <Text style={styles.timeTxt}>Select Time</Text>

                <TouchableOpacity
                  testID={
                    "TimePickerModal-" +
                    (props?.testID ? props?.testID : "") +
                    "-done"
                  }
                  accessibilityLabel={
                    "TimePickerModal-" +
                    (props?.testID ? props?.testID : "") +
                    "-done"
                  }
                  onPress={onCloseTimePicker}
                >
                  <Text style={styles.doneTxt}>Done</Text>
                </TouchableOpacity>
              </View>

              <DateTimePicker
                timeZoneOffsetInMinutes={3600}
                value={time}
                mode="time"
                is24Hour={false}
                display="spinner"
                onChange={handleTimeChange}
                textColor="#000"
                {...props}
                testID={"TimePicker-" + (props?.testID ? props?.testID : "")}
                accessibilityLabel={
                  "TimePicker-" + (props?.testID ? props?.testID : "")
                }
              />
            </View>
          </TouchableOpacity>
        </Modal>
      )}
    </>
  );
};

TimePicker.propTypes = {
  onChange: PropTypes.func,
  setShowDateTime: PropTypes.func,
  showDateTime: PropTypes.bool,
  onClickCancel: PropTypes.func,
  onClickDone: PropTypes.func,
};

export default TimePicker;
