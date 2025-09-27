import React, { useEffect, useState } from "react";
import {
  TouchableOpacity,
  Text,
  View,
  Image,
  ScrollView,
  Dimensions,
} from "react-native";
import PropTypes from "prop-types";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Toast from "react-native-toast-message";
import { ToastPopup } from "@metlife-one/toastpopup";

import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as assets from "@metlife-one/assets";
import { Modal } from "@metlife-one/modal";
import { Button } from "@metlife-one/button/src";
import { SelectSpecificDays } from "@metlife-one/selectspecificdays";
import { TimerAdd } from "@metlife-one/timeradd";

import { dropdown } from "../assets";
import { styles } from "./ReminderFrequencyModalStyles";
import { daysAbbr } from "@metlife-one/healthypushreminder";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const { width } = Dimensions.get("window");

const ReminderFrequencyModal = ({
  errMsg = "",
  placeHolder = "",
  title = "",
  value = "",
  disabled = false,
  data = ["Everyday", "Weekdays", "Weekends"],
  showCustomSubTxt = true,
  customSubTxt = "Receive reminder on specific days, time and multiple\nreminders for each day selected.",
  frequencyIndex,
  setFrequencyIndex = () => {},
  onDurationPressed = () => {},
  setReminderFrequency = () => {},
  reminderFrequency = "",
  reminderTime = [],
  updateReminderTime = () => {},
  showTimerView = true,
  ...props
}) => {
  const insets = useSafeAreaInsets();

  const [openDurationModal, setOpenDurationModal] = useState(false);
  const [selectCustomDays, setSelectCustomDays] = useState([]);

  useEffect(() => {
    if (openDurationModal) {
      setSelectCustomDays(reminderTime);
    }
  }, [reminderTime, openDurationModal]);

  const onChangeCustomDays = (title, isChecked) => {
    // new functon
    let newSelectCustomDays = [...selectCustomDays];
    const foundItem = newSelectCustomDays.findIndex((rt) => rt?.day === title);
    if (foundItem > -1) {
      newSelectCustomDays.splice(foundItem, 1);
    } else {
      newSelectCustomDays.push({ day: title, time: [] });
    }

    setSelectCustomDays(newSelectCustomDays);
  };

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

  const handleOnPress = (duration, index) => {
    // setSelectCustomDays([]);

    if (duration !== "Custom") {
      setOpenDurationModal(false);
    }

    setFrequencyIndex(index);
    setReminderFrequency(duration);
    onDurationPressed(duration);
  };

  const handleApplyBtn = () => {
    if (reminderFrequency.includes("Custom") && selectCustomDays.length === 0) {
      Toast.show({
        type: "error",
        visibilityTime: 8000,
        // text1: "Please select at least one day for custom reminders.",
        text1: "Need to select at least one day",
        // position: "top",
      });
      return;
    }

    var newSelectedDays =
      Array.isArray(selectCustomDays) && selectCustomDays?.map((rt) => rt.day);
    onDurationPressed(daysAbbr(newSelectedDays));

    updateReminderTime(selectCustomDays);

    setOpenDurationModal(false);
  };

  const handleUpdateTimeData = (data, item) => {
    if (reminderFrequency.includes("Custom")) {
      let newReminderTime = [...reminderTime];
      const foundItem = newReminderTime.findIndex((rt) => rt?.day === item);

      if (foundItem > -1) {
        newReminderTime[foundItem].time = data;
      } else {
        newReminderTime.push({ day: item?.day, time: data });
      }
      updateReminderTime(newReminderTime);
    } else {
      updateReminderTime(data);
    }
  };

  return (
    <>
      <View
        style={[
          styles.BorderLine,
          {
            borderBottomColor: getBorderBottomColor(),
          },
        ]}
      >
        <TouchableOpacity
          style={styles.DropdownStyle}
          activeOpacity={0.8}
          onPress={() => setOpenDurationModal(true)}
          disabled={disabled}
          testID="frequency-dateselector-date-input"
          accessibilityLabel="frequency-dateselector-date-input"
          {...props}
        >
          <View style={{ flexDirection: "column", paddingBottom: wp(1) }}>
            {value && <Text style={styles.focusedStyle}>{placeHolder}</Text>}

            {value ? (
              <Text style={styles.textStyle}>{value}</Text>
            ) : (
              <Text style={styles.placeHolder}>{placeHolder}</Text>
            )}
          </View>

          <Image style={styles.icon} source={dropdown} />
        </TouchableOpacity>
      </View>

      {errMsg && <Text style={styles.error}>{errMsg}</Text>}

      {showTimerView && (
        <View>
          <Text style={styles.reminderTxt}>
            Add reminder time below and you can add up more than 1 reminder time
            in a day.
          </Text>

          {reminderFrequency !== "" && (
            <>
              {reminderFrequency.includes("Custom") ? (
                Array.isArray(reminderTime) &&
                reminderTime.map((item, index) => (
                  <TimerAdd
                    key={index}
                    showTitle={true}
                    title={item?.day}
                    time={item?.time}
                    updateTimeData={(val) =>
                      handleUpdateTimeData(val, item?.day)
                    }
                  />
                ))
              ) : (
                <TimerAdd
                  showTitle={false}
                  time={reminderTime}
                  updateTimeData={(val) => handleUpdateTimeData(val)}
                />
              )}
            </>
          )}
        </View>
      )}

      <Modal
        title={title}
        isVisible={openDurationModal}
        onPressClose={() => {
          setSelectCustomDays([]);
          setOpenDurationModal(false);
        }}
        onPressBackdrop={() => setOpenDurationModal(false)}
        customContainerStyle={{
          height: "auto",
          paddingBottom: insets?.bottom || wp(4),
        }}
      >
        <View
          style={{
            position: "absolute",
            top: -110,
            width: Dimensions.get("window").width,
          }}
        >
          <ToastPopup />
        </View>
        <View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: frequencyIndex === data.length ? hp(15) : hp(3),
            }}
          >
            {data.map((duration, index) => {
              return (
                <View key={index}>
                  <TouchableOpacity
                    testID={"options " + index}
                    accessibilityLabel={"options " + index}
                    style={[styles.durationBoxStyle]}
                    onPress={() => handleOnPress(duration, index)}
                    key={index}
                  >
                    <Text
                      style={
                        frequencyIndex === index
                          ? styles.listViewTitle
                          : styles.listTxt
                      }
                    >
                      {duration}
                    </Text>
                  </TouchableOpacity>

                  <View style={styles.borderBottomStyle} />
                </View>
              );
            })}

            <View>
              <TouchableOpacity
                onPress={() => handleOnPress("Custom", data.length)}
                style={[styles.durationBoxStyle, {}]}
              >
                <Text
                  style={
                    frequencyIndex === data.length
                      ? styles.listViewTitle
                      : styles.listTxt
                  }
                >
                  Custom
                </Text>
                {(showCustomSubTxt || frequencyIndex === data.length) && (
                  <Text style={styles.reminderSubTxt}>{customSubTxt}</Text>
                )}
              </TouchableOpacity>
              <View style={styles.borderBottomStyle} />

              {frequencyIndex === data.length && (
                <View>
                  <View style={styles.padding}>
                    {days.map((item, index) => (
                      <View key={index} style={{}}>
                        <SelectSpecificDays
                          // onChangeCustomDays={(item) =>
                          //   onChangeCustomDays(item)
                          // }
                          onChangeCustomDays={onChangeCustomDays}
                          title={item}
                          isPrevChecked={reminderTime.some(
                            (itm) => itm?.day === item
                          )}
                        />
                      </View>
                    ))}
                  </View>
                </View>
              )}
            </View>
          </ScrollView>
          {frequencyIndex === data.length && (
            <View style={styles.btnView}>
              <Button
                text="Apply"
                onPress={handleApplyBtn}
                primary={true}
                whiteReversed={false}
                style={styles.styleBtn}
              />
            </View>
          )}
        </View>
      </Modal>
    </>
  );
};

ReminderFrequencyModal.propTypes = {
  errMsg: PropTypes.string,
  placeHolder: PropTypes.string,
  title: PropTypes.string,
  value: PropTypes.string,
  disabled: PropTypes.bool,
  onDurationPressed: PropTypes.func,
};

export default ReminderFrequencyModal;
