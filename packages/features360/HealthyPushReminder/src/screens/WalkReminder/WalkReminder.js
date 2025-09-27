import React, { useState, useEffect, useRef } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  Animated,
  Platform,
} from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { Controller, useForm } from "react-hook-form";
import moment from "moment";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

import * as assets from "@metlife-one/assets";
import { HeaderInnerPage } from "@metlife-one/header/src";
import { DateSelector } from "@metlife-one/dateselector";
import CustomSwitch from "@metlife-one/customswitch/CustomSwitch";
import { ReminderDurationModal } from "@metlife-one/reminderdurationdodal";
import { ReminderFrequencyModal } from "@metlife-one/reminderfrequencymodal";
import { Button } from "@metlife-one/button/src";
import { SetTime } from "@metlife-one/settime";
import TimePicker from "@metlife-one/timepicker/src/TimePicker";
import { useAuth } from "@metlife-apac/react-hooks";

import {
  weekday,
  weekend,
  deviceReminderLimit,
  reminderEnum,
  getDatesBetweenWithTimeDuration,
  removePrevAndSetNewReminders,
  triggerCancelLocalReminder,
  checkPermission,
} from "../../helper";
import {
  bulkInsert,
  deleteFromTables,
  insertIntoTables,
  selectAllReminderNotificationAlreadyScheduled,
  selectReminderNotificationByUserIdNType,
  selectTables,
  tableEnum,
  updateTables,
} from "../../options/sqliteDatabase";

const WalkReminder = ({ navigation }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    getValues,
  } = useForm({
    mode: "onSubmit",
    defaultValues: {
      reminderFrequency: "",
      preferredTimeInterval: "",
      reminderDuration: "",
      startDate: moment().format("YYYY-MM-DD"),
      startTime: moment().format("hh:mm A"),
    },
  });
  const values = watch();
  const { profile } = useAuth();
  const [reminder, setReminder] = useState(true);

  const [reminderFrequency, setReminderFrequency] = useState("");
  const [reminderDays, setReminderDays] = useState([]);
  const [frequencyIndex, setFrequencyIndex] = useState(null);

  const [selectDurationIndex, setSelectDurationIndex] = useState();
  const [onselectDuration, setOnselectDuration] = useState();

  const [selectTimeInterval, setSelectTimeInterval] = useState();
  const [reminderDurationIndex, setReminderDurationIndex] = useState(null);

  const [iosStartDate, setIosStartDate] = useState(null);
  const [iosEndDate, setIosEndDate] = useState(null);

  const [showStartTime, setShowStartTime] = useState(false);
  const [showEndTime, setShowEndTime] = useState(false);

  const [reminderId, setReminderId] = useState(null);
  const animationHeight = useRef(new Animated.Value(1000)).current;

  const insets = useSafeAreaInsets();

  const handleApplyPress = (data) => {
    __DEV__ &&
      console.warn(
        "reminderFrequency",
        reminderDays,
        reminderFrequency.includes("Custom")
      );

    const startTime = moment(data?.startTime, "hh:mm A");
    const endTime = moment(data?.endTime, "hh:mm A");
    const diffMinutes = Math.abs(endTime.diff(startTime, "minutes"));
    if (diffMinutes < data?.preferredTimeInterval * 60) {
      Toast.show({
        type: "error",
        text1: `Time difference is less than ${data?.preferredTimeInterval} hour(s)`,
      });
      return;
    }

    if (reminderFrequency.includes("Custom")) {
      if (reminderDays.length <= 0) {
        Toast.show({
          type: "error",
          text1: "Need to select at least 1 day",
          zIndex: 1000,
          position: "top",
        });
        return;
      }
      if (reminderDays.length === 0) {
        Toast.show({
          type: "error",
          text1: "Please add a time to set reminder",
        });

        return;
      }
    } else {
    }
    const newData = {
      ...data,
      startDate: data.startDate,
      startTime: data.startTime,
      endDate: data.endDate,
      endTime: data.endTime,
      frequencyType: data.reminderFrequency,
      reminderType: reminderEnum.standupandwalk,
      isEnabled: reminder,
      interval: data.preferredTimeInterval,
      username: profile?.userName || "",
      hasEndDate: data?.reminderDuration === "Until specific end date",
    };

    enableReminder(newData);
  };

  const enableReminder = (newData) => {
    const {
      startDate,
      startTime,
      endTime,
      hasEndDate,
      endDate,
      interval,
      frequencyType,
    } = newData;

    const customDays = reminderDays.map((rm) => rm?.day || "");

    // Mapping frequency type to meta-datas  Everyday => [], Weekend => [Sat, Sun]
    const days =
      frequencyType === "Everyday"
        ? []
        : frequencyType === "Weekdays"
        ? weekday
        : frequencyType === "Weekends"
        ? weekend
        : customDays;

    // triggerFrequencyType is the data that will be sent to localNotification's repeatType
    const triggerFrequencyType = hasEndDate
      ? undefined
      : frequencyType === "Everyday"
      ? "day"
      : "week";

    let reminderDates = [];
    let yearEndDate = moment(startDate).toDate();
    yearEndDate.setFullYear(yearEndDate.getFullYear() + 1);
    // getDatesBetweenWithTimeDuration is used to calculate dates
    reminderDates = getDatesBetweenWithTimeDuration(
      moment(startDate, "YYYY-MM-DD").toDate(),
      hasEndDate ? moment(endDate, "YYYY-MM-DD").toDate() : yearEndDate,
      interval,
      days,
      moment(startTime, "hh:mm A").toDate(),
      moment(endTime, "hh:mm A").toDate()
    );

    if (reminderId === null) {
      // If there doesnot exist a reminderId, insert into standup-walk-reminder table
      insertNotificationTable(newData, reminderDates, triggerFrequencyType);
    } else {
      // If there exist a reminderId, update into standup-walk-reminder table
      updateNotificationTable(newData, reminderDates, triggerFrequencyType);
    }
  };

  const disableReminder = async () => {
    if (reminderId) {
      try {
        await updateTables(
          {
            is_enabled: 0,
          },
          {
            user_id: profile?.userName || "",
            id: reminderId,
          },
          tableEnum.standupWalkReminder
        );

        const response = await selectReminderNotificationByUserIdNType({
          username: profile?.userName || "",
          reminderType: reminderEnum.standupandwalk,
        });

        if (Array.isArray(response) && response.length > 0) {
          triggerCancelLocalReminder(
            response.map((localNoti) => localNoti?.notification_id)
          );

          // Delete all the reminder by reminder_type (standup-walk) from reminder_notification table
          await deleteFromTables(tableEnum.reminderNotification, {
            user_id: profile?.userName || "",
            reminder_type: reminderEnum.standupandwalk,
          });

          Toast.show({
            type: "success",
            text1: "Exercise reminder disabled successfully",
          });
        }
      } catch (err) {
        Toast.show({
          type: "error",
          text1: "Failed to disable exercise reminder",
        });
      }
    }
  };

  useEffect(() => {
    if (reminder) {
      checkPermission();
      Animated.timing(animationHeight, {
        duration: 1000,
        toValue: 1000,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(animationHeight, {
        duration: 1000,
        toValue: 0,
        useNativeDriver: false,
      }).start();

      disableReminder();
    }
  }, [reminder]);

  /**
   * Inserts
   * @param {Object} reminderData {username, reminderType, ...} Data need to be inserted in exercise-reminder-table and exercise-frequency-table
   * @param {Array} reminderDates ['2023-03-25 23:15:12','2023-03-26 23:15:12'] Datetime(string) that needs to be reschedule/schedule in notification-reminder table
   * @param {String} reminderRepeat 'day','week','single' Repeat Type used for localNotifcation's repeatType
   */
  const insertNotificationTable = async (
    reminderData,
    reminderDates,
    reminderRepeat
  ) => {
    const {
      username,
      reminderType,
      reminderDuration,
      endDate,
      startDate,
      startTime,
      endTime,
      reminderFrequency,
      interval,
    } = reminderData;
    try {
      const endDateValue =
        reminderDuration === "Until specific end date" ? endDate : "";
      // insert into standup walk reminder
      const insertedReminderId = await insertIntoTables(
        {
          user_id: username,
          start_date: startDate,
          end_date: endDateValue,
          is_enabled: 1,
          start_time: startTime,
          end_time: endTime,
          frequency: reminderFrequency,
          interval,
        },
        tableEnum.standupWalkReminder
      );
      // insert into notification table with notification_id:null
      const newReminderNotifications = reminderDates.map((dts) => {
        return {
          reminder_id: insertedReminderId,
          notification_id: "",
          date_time: dts,
          reminder_type: reminderType,
          description: "",
          reminder_status: "",
          user_id: username,
          reminder_repeat: reminderRepeat,
          is_enabled: 1,
        };
      });

      await bulkInsert(
        newReminderNotifications,
        tableEnum.reminderNotification
      );

      // update all notification_id with the schedule notificaiton id
      await removePrevAndSetNewReminders(username, deviceReminderLimit);

      Toast.show({
        type: "success",
        text1: "Reminder is successfully set.",
      });

      navigation.goBack();
    } catch (err) {
      Toast.show({
        type: "error",
        text1: "Failed to set reminders!",
      });
    }
  };

  /**
   * Updates
   * @param {Object} reminderData {username, reminderType, ...} Data need to be inserted in exercise-reminder-table and exercise-frequency-table
   * @param {Array} reminderDates ['2023-03-25 23:15:12','2023-03-26 23:15:12'] Datetime(string) that needs to be reschedule/schedule in notification-reminder table
   * @param {String} reminderRepeat 'day','week','single' Repeat Type used for localNotifcation's repeatType
   */
  const updateNotificationTable = async (
    reminderData,
    reminderDates,
    reminderRepeat
  ) => {
    try {
      const {
        username,
        reminderType,
        reminderDuration,
        endDate,
        startDate,
        startTime,
        endTime,
        reminderFrequency,
        interval,
      } = reminderData;
      const endDateValue =
        reminderDuration === "Until specific end date" ? endDate : "";

      // Update stand up and walk reminder table
      await updateTables(
        {
          start_date: startDate,
          end_date: endDateValue,
          is_enabled: 1,
          start_time: startTime,
          end_time: endTime,
          frequency: reminderFrequency,
          interval,
        },
        {
          user_id: username,
          id: reminderId,
        },
        tableEnum.standupWalkReminder
      );

      // Retrive all the scheduled notification reminders of the logged in user to cancel those notification specifically belonging to 360Health
      const scheduledNotification =
        await selectAllReminderNotificationAlreadyScheduled(username);

      // Cancel all the scheduled reminders of the 360Health only
      if (
        Array.isArray(scheduledNotification) &&
        scheduledNotification.length > 0
      ) {
        triggerCancelLocalReminder(
          scheduledNotification.map(
            (localnotifi) => localnotifi?.notification_id
          )
        );

        // Reset the notification_id to null in the table to empty after deleting all the scheduled reminders for rescheduling ...
        await updateTables(
          { notification_id: "" },
          { user_id: username },
          tableEnum.reminderNotification
        );
      }

      // Delete the previous/old reminders by reminder_type (standupandwalk) from reminder_notification table so that we can INSERT the new updated data
      await deleteFromTables(tableEnum.reminderNotification, {
        user_id: profile?.userName,
        reminder_type: reminderEnum.standupandwalk,
      });

      // Bulk insert the new reminders in reminder_notification table
      const newReminderNotifications = reminderDates.map((dts) => {
        return {
          reminder_id: reminderId,
          notification_id: "",
          date_time: dts,
          reminder_type: reminderType,
          description: "",
          reminder_status: "",
          user_id: username,
          reminder_repeat: reminderRepeat,
          is_enabled: 1,
        };
      });

      await bulkInsert(
        newReminderNotifications,
        tableEnum.reminderNotification
      );

      // Reschedule the reminders
      await removePrevAndSetNewReminders(username, deviceReminderLimit);

      Toast.show({
        type: "success",
        text1: "Reminder updated successfully.",
      });

      navigation.goBack();
    } catch (err) {
      Toast.show({
        type: "error",
        text1: "Failed to set reminders!",
      });
    }
  };
  function getFullDayName(abbreviatedDay) {
    const daysMapping = {
      Mon: "Monday",
      Tue: "Tuesday",
      Wed: "Wednesday",
      Thurs: "Thursday",
      Fri: "Friday",
      Sat: "Saturday",
      Sun: "Sunday",
    };
    return daysMapping[abbreviatedDay] || "Invalid Day";
  }
  // Get data from the table to get any record present for the logged-in user (for editing)
  const checkAlreadyCreatedReminder = async () => {
    try {
      // Get data from table if any to prefill the data of the logged in user
      const response = await selectTables(
        tableEnum.standupWalkReminder,
        false,
        { user_id: profile?.userName || "" }
      );

      if (Array.isArray(response) && response.length > 0) {
        //Pre populating data present in the DB for view/editing
        const {
          id,
          start_date,
          end_date,
          start_time,
          end_time,
          frequency,
          is_enabled,
          interval,
          user_id,
        } = response[0];
        setReminder(is_enabled === 1);
        const testD = frequency.split(":");

        if (testD.length > 1) {
          let testDays = testD[1].split(",");
          const result = testDays?.map((day) => {
            return { day: getFullDayName(day?.trim()), time: [] };
          });

          setReminderDays(result);
        }

        setReminderFrequency(frequency);
        setFrequencyIndex(
          frequency === "Everyday"
            ? 0
            : frequency === "Weekdays"
            ? 1
            : frequency === "Weekends"
            ? 2
            : 3
        );

        setValue("reminderFrequency", frequency);
        setValue("preferredTimeInterval", interval);
        setValue("startTime", start_time);
        setValue("endTime", end_time);
        setValue("startDate", start_date);
        setValue(
          "reminderDuration",
          end_date === "" ? "No end date" : "Until specific end date"
        );
        setValue("endDate", end_date);
        setReminderId(id);
        setReminderDurationIndex(end_date === "" ? 0 : 1);
      }
    } catch (err) {}
  };

  useEffect(() => {
    checkAlreadyCreatedReminder();
  }, []);

  return (
    <View style={[styles.main, { paddingBottom: insets?.bottom || wp(4) }]}>
      <HeaderInnerPage
        title="Stand Up and Walk Reminder"
        showCloseButton={false}
        onPressBack={() => navigation.goBack()}
      />

      <View style={{ flex: 1 }}>
        <CustomSwitch
          testID="walkReminder-send-switch"
          accessibilityLabel="walkReminder-send-switch"
          labelStyle={styles.switchLabel}
          CustomContainerStyle={styles.switchStyle}
          label="Send me a reminder"
          onToggle={() => setReminder(!reminder)}
          isOn={reminder}
        />

        <View style={{ flex: 1 }}>
          <Animated.View style={{ flex: 1, maxHeight: animationHeight }}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.gap} />

              <View style={styles.container}>
                <Text style={styles.titleTxt}>
                  Set Stand Up & Walk Reminder
                </Text>
                <View style={styles.margin}>
                  <Controller
                    control={control}
                    render={({ field: { onChange, value } }, ...props) => {
                      return (
                        <ReminderFrequencyModal
                          showTimerView={false}
                          customSubTxt={"Receive reminder on specific days."}
                          setFrequencyIndex={setFrequencyIndex}
                          frequencyIndex={frequencyIndex}
                          value={value}
                          placeHolder={"Reminder Frequency"}
                          errMsg={errors?.reminderFrequency?.message}
                          title={"Reminder Frequency"}
                          reminderFrequency={reminderFrequency}
                          setReminderFrequency={setReminderFrequency}
                          reminderTime={reminderDays}
                          updateReminderTime={setReminderDays}
                          onDurationPressed={(val) => {
                            onChange(val);
                            setReminderDays([]);
                          }}
                          {...props}
                        />
                      );
                    }}
                    name="reminderFrequency"
                    rules={{
                      required: {
                        value: true,
                        message: "This field is required.",
                      },
                    }}
                  />
                </View>

                <View style={styles.margin}>
                  <Controller
                    control={control}
                    render={({ field: { onChange, value } }, ...props) => {
                      return (
                        <ReminderDurationModal
                          setOnselectDuration={setSelectTimeInterval}
                          onselectDuration={selectTimeInterval}
                          value={
                            value === ""
                              ? ""
                              : value > 1
                              ? "Every " + value + " hours"
                              : "Every " + value + " hour"
                          }
                          errMsg={errors?.preferredTimeInterval?.message}
                          placeHolder={"Reminder Time Interval"}
                          data={[
                            { label: "Every 1 hour", value: 1 },
                            { label: "Every 2 hours", value: 2 },
                            { label: "Every 3 hours", value: 3 },
                          ]}
                          title={"Reminder Time Interval"}
                          onDurationPressed={(value) => {
                            onChange(value);
                          }}
                          testID="hour-duration"
                          accessibilityLabel="hour-duration"
                          {...props}
                        />
                      );
                    }}
                    name="preferredTimeInterval"
                    rules={{
                      required: {
                        value: true,
                        message: "This field is required.",
                      },
                    }}
                  />
                </View>
                <View>
                  <View style={styles.margin}>
                    <Controller
                      control={control}
                      render={({ field: { onChange, value } }, ...props) => {
                        return (
                          <>
                            <SetTime
                              placeHolder={"Start Time"}
                              onPress={() => {
                                setShowStartTime(true);
                                setShowEndTime(false);
                              }}
                              value={value}
                              errMsg={errors?.startTime?.message}
                              testID="walkReminder-time-input-start"
                              accessibilityLabel="walkReminder-time-input-start"
                            />

                            {showStartTime && (
                              <TimePicker
                                testID="timepicker-startTime-picker"
                                accessibilityLabel="timepicker-startTime-picker"
                                time={
                                  iosStartDate == null
                                    ? value && moment(value, "hh:mm A").toDate()
                                    : moment(iosStartDate).toDate()
                                }
                                onTimeArrayChange={(event, selectedTime) => {
                                  setValue("endTime", undefined);

                                  if (Platform.OS == "android") {
                                    if (event.type === "set") {
                                      setShowEndTime(false);
                                      setShowStartTime(false);

                                      onChange(
                                        moment(selectedTime).format("hh:mm A")
                                      );

                                      return;
                                    }

                                    return;
                                  }
                                  setIosStartDate(selectedTime);
                                }}
                                onCloseTimePicker={() => {
                                  setShowStartTime(false);
                                  if (Platform.OS == "ios") {
                                    onChange(
                                      moment(iosStartDate || new Date()).format(
                                        "hh:mm A"
                                      )
                                    );
                                  }
                                }}
                                onCancelTimePicker={() =>
                                  setShowStartTime(false)
                                }
                                showDateTime={showStartTime}
                              />
                            )}
                          </>
                        );
                      }}
                      name="startTime"
                      rules={{
                        required: {
                          value: true,
                          message: "This field is required.",
                        },
                      }}
                    />
                  </View>
                </View>

                <View>
                  <View style={styles.margin}>
                    <Controller
                      control={control}
                      render={({ field: { onChange, value } }, ...props) => {
                        /// endate validation
                        //// save
                        return (
                          <>
                            <SetTime
                              onPress={() => {
                                setShowStartTime(false);
                                setShowEndTime(!showEndTime);
                              }}
                              placeHolder={"End Time"}
                              value={value}
                              errMsg={errors?.endTime?.message}
                              testID="walkReminder-time-input-end"
                              accessibilityLabel="walkReminder-time-input-end"
                            />

                            {showEndTime && (
                              <TimePicker
                                testID="timepicker-endTime-picker"
                                accessibilityLabel="timepicker-endTime-picker"
                                minimumDate={
                                  getValues("startTime")
                                    ? moment(
                                        getValues("startTime"),
                                        "hh:mm A"
                                      ).toDate()
                                    : new Date()
                                }
                                time={
                                  iosEndDate == null
                                    ? value && moment(value, "hh:mm A").toDate()
                                    : moment(iosEndDate).toDate()
                                }
                                onTimeArrayChange={(event, selectedTime) => {
                                  const getDate = getValues("startTime")
                                    ? moment(
                                        getValues("startTime"),
                                        "hh:mm A"
                                      ).toDate()
                                    : new Date();

                                  if (Platform.OS == "android") {
                                    if (getDate > selectedTime) {
                                      Toast.show({
                                        text1:
                                          "Ensure the end time is after the start time",
                                        type: "error",
                                      });

                                      setShowEndTime(false);

                                      return;
                                    }
                                  }
                                  if (Platform.OS == "android") {
                                    if (event.type === "set") {
                                      setShowEndTime(false);
                                      setShowEndTime(false);
                                      onChange(
                                        moment(selectedTime).format("hh:mm A")
                                      );
                                      return;
                                    }

                                    return;
                                  }

                                  setIosEndDate(selectedTime);
                                }}
                                onCloseTimePicker={() => {
                                  setShowEndTime(false);
                                  if (Platform.OS == "ios") {
                                    onChange(
                                      moment(iosEndDate || new Date()).format(
                                        "hh:mm A"
                                      )
                                    );
                                  }
                                }}
                                onCancelTimePicker={() => setShowEndTime(false)}
                                showDateTime={showEndTime}
                              />
                            )}
                          </>
                        );
                      }}
                      name="endTime"
                      rules={{
                        required: {
                          value: true,
                          message: "This field is required.",
                        },
                      }}
                    />
                  </View>
                </View>
              </View>
              <View style={styles.gap} />

              <View style={styles.container}>
                <Text style={styles.titleTxt}>Reminder Duration</Text>
                <View style={styles.margin}>
                  <Controller
                    control={control}
                    render={({ field: { onChange, value } }, ...props) => {
                      return (
                        <DateSelector
                          testID="date-selected-start-date"
                          accessibilityLabel="date-selected-start-date"
                          value={value}
                          placeHolder={"Start Date"}
                          errMsg={errors?.startDate?.message}
                          calendarTitle={"Start Date"}
                          onDayPress={(val) => {
                            onChange(val);
                            setValue("endDate", "");
                          }}
                          disabledCurrentDate={false}
                          isWeekEndsDisabled={false}
                          {...props}
                        />
                      );
                    }}
                    name="startDate"
                    rules={{
                      required: {
                        value: true,
                        message: "This field is required.",
                      },
                    }}
                  />
                </View>

                <View style={styles.margin}>
                  <Controller
                    control={control}
                    render={({ field: { onChange, value } }, ...props) => {
                      return (
                        <ReminderDurationModal
                          value={value}
                          placeHolder={"Reminder Duration"}
                          reminderDurationIndex={reminderDurationIndex}
                          setReminderDurationIndex={setReminderDurationIndex}
                          errMsg={errors?.reminderDuration?.message}
                          title={"Reminder Duration"}
                          onDurationPressed={onChange}
                          testID="until-duration"
                          accessibilityLabel="until-duration"
                          {...props}
                        />
                      );
                    }}
                    name="reminderDuration"
                    rules={{
                      required: {
                        value: true,
                        message: "This field is required.",
                      },
                    }}
                  />
                </View>

                {reminderDurationIndex === 1 && (
                  <View style={styles.margin}>
                    <Controller
                      control={control}
                      render={({ field: { onChange, value } }, ...props) => {
                        return (
                          <DateSelector
                            testID="date-selected-end-date"
                            accessibilityLabel="date-selected-end-date"
                            value={value}
                            placeHolder={"End Date"}
                            errMsg={errors?.endDate?.message || ""}
                            calendarTitle={"End Date"}
                            onDayPress={onChange}
                            disabledCurrentDate={false}
                            isWeekEndsDisabled={false}
                            minDate={
                              values?.startDate !== "" &&
                              moment(values?.startDate).isAfter(moment())
                                ? moment(values?.startDate).format("YYYY-MM-DD")
                                : moment().format("YYYY-MM-DD")
                            }
                            maxDate={
                              values?.startDate !== ""
                                ? moment(values?.startDate)
                                    .clone()
                                    .add(1, "year")
                                    .format("YYYY-MM-DD")
                                : moment()
                                    .clone()
                                    .add(1, "year")
                                    .format("YYYY-MM-DD")
                            }
                            {...props}
                          />
                        );
                      }}
                      name="endDate"
                      rules={{
                        required: {
                          value: true,
                          message: "This field is required.",
                        },
                      }}
                    />
                  </View>
                )}
              </View>
            </ScrollView>
          </Animated.View>
        </View>
      </View>

      {reminder && (
        <Button
          testID="walkreminder-save-btn"
          accessibilityLabel="walkreminder-save-btn"
          text="Save"
          onPress={handleSubmit(handleApplyPress)}
          primary={true}
          whiteReversed={false}
          style={{
            marginHorizontal: wp(4),
          }}
        />
      )}
    </View>
  );
};

export default WalkReminder;

const styles = StyleSheet.create({
  main: { flex: 1, backgroundColor: assets.textLightColor },
  gap: { height: hp(2), backgroundColor: assets.neutralColor },

  container: {
    backgroundColor: assets.textLightColor,
    paddingVertical: wp(5),
    paddingHorizontal: wp(4),
    marginTop: wp(4),
  },
  titleTxt: {
    fontFamily: assets.fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    color: assets.textDarkColor,
  },
  margin: { marginTop: 10 },
  switchStyle: {
    backgroundColor: assets.textLightColor,
    justifyContent: "space-between",
    paddingVertical: wp(5),
    paddingHorizontal: wp(4),
  },
  switchLabel: {
    padding: 0,
    fontFamily: assets.fontFamily.NotoSans.Regular,
    color: assets.textDarkColor,
  },
});
