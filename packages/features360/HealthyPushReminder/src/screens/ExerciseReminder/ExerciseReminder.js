import React, { useEffect, useRef, useState } from "react";
import { View, ScrollView, StyleSheet, Text, Animated } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { Controller, useForm } from "react-hook-form";
import moment from "moment";
import Toast from "react-native-toast-message";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import * as assets from "@metlife-one/assets";
import { HeaderInnerPage } from "@metlife-one/header";
import { DateSelector } from "@metlife-one/dateselector";
import CustomSwitch from "@metlife-one/customswitch/CustomSwitch";
import { ReminderDurationModal } from "@metlife-one/reminderdurationdodal";
import { ReminderFrequencyModal } from "@metlife-one/reminderfrequencymodal";
import { Button } from "@metlife-one/button";
import { useAuth } from "@metlife-apac/react-hooks";
import { isEmpty } from "lodash";
import {
  insertIntoTables,
  updateTables,
  tableEnum,
  selectFromExerciseReminderJoinFrequency,
  selectAllReminderNotificationAlreadyScheduled,
  selectReminderNotificationByUserIdNType,
  bulkInsert,
  deleteFromTables,
} from "../../options/sqliteDatabase";

import {
  getInBetweenDatesWithEndDate,
  getInBetweenDatesWithoutEndDate,
  getDatesByWeekday,
  triggerCancelLocalReminder,
  removePrevAndSetNewReminders,
  deviceReminderLimit,
  weekday,
  weekend,
  reminderEnum,
  checkPermission,
  daysAbbr,
} from "../../helper";

const ExerciseReminder = ({ navigation }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    getValues,
    watch,
  } = useForm({
    mode: "onSubmit",
    defaultValues: {
      reminderFrequency: "",
      startDate: moment().format("YYYY-MM-DD"),
      reminderDuration: "",
      endDate: "",
    },
  });
  const values = watch();
  const [reminder, setReminder] = useState(true);
  const [frequencyIndex, setFrequencyIndex] = useState(null);
  const [reminderDurationIndex, setReminderDurationIndex] = useState(null);

  const [reminderFrequency, setReminderFrequency] = useState("");
  const [reminderTime, setReminderTime] = useState([]);

  const [reminderId, setReminderId] = useState(null);

  const insets = useSafeAreaInsets();

  const { profile } = useAuth();

  const animationHeight = useRef(new Animated.Value(1000)).current;

  useEffect(() => {
    // Get data from the exercise table and exercise frequency table to get any record present for the logged-in user (for editing)
    const checkAlreadyCreatedReminder = async () => {
      try {
        const response = await selectFromExerciseReminderJoinFrequency(
          profile?.userName || ""
        );
        if (Array.isArray(response) && response.length > 0) {
          //Pre populating data present in the DB for view/editing
          const {
            end_date,
            exercise_reminder_id,
            is_enabled,
            name,
            start_date,
            time,
          } = response[0];
          setReminder(is_enabled === 1);

          setReminderFrequency(name);
          setFrequencyIndex(
            name === "Everyday"
              ? 0
              : name === "Weekdays"
              ? 1
              : name === "Weekends"
              ? 2
              : 3
          );
          const theTime = JSON.parse(time);
          __DEV__ && console.warn(theTime, "theTime");
          setValue(
            "reminderFrequency",
            !isEmpty(theTime.filter((v) => v?.day))
              ? name + ": " + theTime.map((v) => daysAbbr(v?.day)).join(", ")
              : name
          );
          setValue("startDate", start_date);
          setValue(
            "reminderDuration",
            isEmpty(end_date) ? "No end date" : "Until specific end date"
          );
          setValue("endDate", end_date);
          setReminderTime(theTime);
          setReminderId(exercise_reminder_id);
          setReminderDurationIndex(isEmpty(end_date) ? 0 : 1);
        }
      } catch (err) {}
    };

    checkAlreadyCreatedReminder();
  }, []);

  useEffect(() => {
    if (reminder) {
      Animated.timing(animationHeight, {
        duration: 1000,
        toValue: 1000,
        useNativeDriver: false,
      }).start();
      checkPermission();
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
      isEnabled,
      reminderFrequency,
      frequencyType,
      time,
    } = reminderData;
    try {
      const endDateValue =
        reminderDuration === "Until specific end date" ? endDate : "";

      const insertedReminderId = await insertIntoTables(
        {
          user_id: username,
          start_date: startDate,
          end_date: endDateValue,
          is_enabled: isEnabled ? 1 : 0,
        },
        tableEnum.exerciseReminder
      );
      await insertIntoTables(
        {
          name: reminderFrequency,
          time: JSON.stringify(time),
          exercise_reminder_id: insertedReminderId,
        },
        tableEnum.exerciseFrequency
      );

      // Bulk insert the new reminders in reminder_notification table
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

      await removePrevAndSetNewReminders(username, deviceReminderLimit);

      Toast.show({
        type: "success",
        text1: "Reminder is successfully set.",
      });

      navigation.goBack();
    } catch (err) {
      // __DEV__ && console.log("err", err);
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
    const payload = { ...reminderData, reminderId };
    const { reminderType, username } = reminderData;

    try {
      const {
        frequencyType,
        time,
        reminderId,
        startDate,
        endDate,
        reminderDuration,
        reminderFrequency,
        isEnabled,
      } = payload;

      // Update exercise reminder table
      await updateTables(
        {
          start_date: startDate,
          end_date: endDate,
          is_enabled: isEnabled ? 1 : 0,
        },
        {
          user_id: username,
          id: reminderId,
        },
        tableEnum.exerciseReminder
      );

      // Update exercise frequency table
      await updateTables(
        {
          name: reminderFrequency,
          time: JSON.stringify(time),
        },
        {
          exercise_reminder_id: reminderId,
        },
        tableEnum.exerciseFrequency
      );

      // Retrive all the scheduled notification reminders of the logged in user.
      const scheduledNotification =
        await selectAllReminderNotificationAlreadyScheduled(username);

      // Cancel all the scheduled reminders
      if (
        Array.isArray(scheduledNotification) &&
        scheduledNotification.length > 0
      ) {
        triggerCancelLocalReminder(
          scheduledNotification.map(
            (localnotifi) => localnotifi?.notification_id
          )
        );

        // Reset the notification_id in the table to empty after deleting all the scheduled reminders
        await updateTables(
          { notification_id: "" },
          { user_id: username },
          tableEnum.reminderNotification
        );
      }

      // Delete the previous reminder by reminder_type (exercise) from reminder_notification table
      await deleteFromTables(tableEnum.reminderNotification, {
        user_id: profile?.userName || "",
        reminder_type: reminderEnum.exercise,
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
      // __DEV__ && console.log("err", err);
      Toast.show({
        type: "error",
        text1: "Failed to set reminders!",
      });
    }
  };

  const enableReminder = (newData) => {
    const { startDate, hasEndDate, endDate, time, frequencyType } = newData;

    // Mapping frequency type to meta-datas  Everyday => [], Weekend => [Sat, Sun]
    const days =
      frequencyType === "Everyday"
        ? []
        : frequencyType === "Weekdays"
        ? weekday
        : weekend;
    // triggerFrequencyType is the data that will be sent to localNotification's repeatType
    const triggerFrequencyType = hasEndDate
      ? undefined
      : frequencyType === "Everyday"
      ? "day"
      : "week";

    let reminderDates = [];

    if (frequencyType?.includes("Custom")) {
      // getDatesByWeekday will return an array of datetime(string) to be entered in reminder table for custom
      reminderDates = getDatesByWeekday(
        startDate,
        hasEndDate ? endDate : null,
        time
      );
    } else {
      if (hasEndDate) {
        // getInBetweenDatesWithEndDate will return an array of datetime(string) to be entered in reminder table
        reminderDates = getInBetweenDatesWithEndDate(newData, days);
      } else {
        // getInBetweenDatesWithoutEndDate will return an array of datetime(string) to be entered in reminder table
        // reminderDates = getInBetweenDatesWithoutEndDate(newData, days);
        let yearEndDate = moment(newData?.startDate).toDate();
        yearEndDate.setFullYear(yearEndDate.getFullYear() + 1);
        reminderDates = getInBetweenDatesWithEndDate(
          { ...newData, endDate: yearEndDate },
          days
        );
      }
    }
    if (reminderId === null) {
      // If there doesnot exist a reminderId, insert into exercise-reminder table
      insertNotificationTable(newData, reminderDates, triggerFrequencyType);
    } else {
      // If there exist a reminderId, update into exercise-reminder table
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
          tableEnum.exerciseReminder
        );

        const response = await selectReminderNotificationByUserIdNType({
          username: profile?.userName || "",
          reminderType: reminderEnum.exercise,
        });

        if (Array.isArray(response) && response.length > 0) {
          triggerCancelLocalReminder(
            response.map((localNoti) => localNoti?.notification_id)
          );

          // Delete all the reminder by reminder_type (exercise) from reminder_notification table
          await deleteFromTables(tableEnum.reminderNotification, {
            user_id: profile?.userName || "",
            reminder_type: reminderEnum.exercise,
          });

          Toast.show({
            type: "success",
            text1: "Exercise reminder disabled successfully",
          });
        }
      } catch (err) {
        // __DEV__ && console.log("Err", err);
        Toast.show({
          type: "error",
          text1: "Failed to disable exercise reminder",
        });
      }
    }
  };

  const handleApplyButtonPress = (data) => {
    // Validations
    if (reminderFrequency.includes("Custom")) {
      if (reminderTime.length <= 0) {
        Toast.show({
          type: "error",
          text1: "Need to select at least 1 day",
        });
        return;
      }

      const hasEmptyTime = reminderTime.some(
        (obj) => Array.isArray(obj.time) && obj.time.length === 0
      );
      if (hasEmptyTime) {
        Toast.show({
          type: "error",
          text1: "Please add a time to set reminder",
        });

        return;
      }
    } else {
      if (reminderTime.length === 0) {
        Toast.show({
          type: "error",
          text1: "Please add a time to set reminder",
        });

        return;
      }
    }
    // __DEV__ && console.log("data", data);

    // Formatting data to insert/update in the DB
    const newData = {
      ...data,
      username: profile?.userName || "",
      reminderType: reminderEnum.exercise,
      frequencyType: reminderFrequency,
      reminderFrequency: reminderFrequency,
      time: reminderTime,
      isEnabled: reminder,
      reminderDuration: data?.reminderDuration,
      hasEndDate: data?.reminderDuration === "Until specific end date",
      endDate:
        data?.reminderDuration == "Until specific end date"
          ? data.endDate
          : null,

      // endDate: undefined,
      // frequencyType: "Everyday",
      // hasEndDate: false,
      // isEnabled: true,
      // reminderDuration: "No end date",
      // reminderFrequency: "Everyday",
      // reminderType: "exercise",
      // startDate: "2023-08-23",
      // time: ["2023-08-23T12:50:00.000Z"],
      // username: "9869148756",
    };

    // __DEV__ && console.log(newData, "exercise NewDatas");

    enableReminder(newData);
  };

  const onToggleSwicth = () => setReminder(!reminder);

  return (
    <View style={[styles.main, { paddingBottom: insets?.bottom || wp(4) }]}>
      <HeaderInnerPage
        title="Exercise Reminder"
        showCloseButton={false}
        onPressBack={() => navigation.goBack()}
      />

      <View style={{ flex: 1 }}>
        <CustomSwitch
          labelStyle={styles.switchLabel}
          CustomContainerStyle={styles.switchStyle}
          label="Send me a reminder"
          onToggle={onToggleSwicth}
          isOn={reminder}
        />

        <View style={{ flex: 1 }}>
          <Animated.View style={{ flex: 1, maxHeight: animationHeight }}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.gap} />
              <View style={styles.container}>
                <Text style={styles.titleTxt}>Set Exercise Reminder</Text>

                <View style={styles.margin}>
                  <Controller
                    control={control}
                    render={({ field: { onChange, value } }, ...props) => {
                      return (
                        <ReminderFrequencyModal
                          setFrequencyIndex={setFrequencyIndex}
                          frequencyIndex={frequencyIndex}
                          value={value}
                          placeHolder={"Reminder Frequency"}
                          errMsg={errors?.reminderFrequency?.message}
                          title={"Reminder Frequency"}
                          reminderFrequency={reminderFrequency}
                          setReminderFrequency={setReminderFrequency}
                          reminderTime={reminderTime}
                          updateReminderTime={setReminderTime}
                          onDurationPressed={(val) => {
                            onChange(val);

                            setReminderTime([]);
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
                          testID={"date-picker-selector-input-" + "Start Date"}
                          accessibilityLabel={
                            "date-picker-selector-input-" + "Start Date"
                          }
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
                            testID={"date-picker-selector-input-" + "End Date"}
                            accessibilityLabel={
                              "date-picker-selector-input-" + "End Date"
                            }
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

            {reminder && (
              <Button
                testID="exerciseReminder-save-btn"
                accessibilityLabel="exerciseReminder-save-btn"
                text="Save"
                onPress={handleSubmit(handleApplyButtonPress)}
                primary={true}
                whiteReversed={false}
                style={{
                  marginHorizontal: wp(4),
                  marginTop: wp(5),
                }}
                disabled={!reminder && reminderId === null}
              />
            )}
          </Animated.View>
        </View>
      </View>
    </View>
  );
};

export default ExerciseReminder;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: assets.textLightColor,
  },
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
    color: "black",
  },
  reminderTxt: {
    fontFamily: assets.fontFamily.NotoSans.Regular,
    fontSize: 16,
    marginTop: hp(2),
    color: "black",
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
    color: "black",
  },
});
