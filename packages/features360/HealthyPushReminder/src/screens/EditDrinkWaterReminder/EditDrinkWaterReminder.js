import React, { useState, useEffect, useRef } from "react";
import { View, ScrollView, Text, Animated, Platform } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { Controller, useForm } from "react-hook-form";
import moment from "moment";
import Toast from "react-native-toast-message";

import { HeaderInnerPage } from "@metlife-one/header/src";
import { DateSelector } from "@metlife-one/dateselector";
import CustomSwitch from "@metlife-one/customswitch/CustomSwitch";
import { ReminderDurationModal } from "@metlife-one/reminderdurationdodal";
import { Button } from "@metlife-one/button/src";
import { SetTime } from "@metlife-one/settime";
import TimePicker from "@metlife-one/timepicker/src/TimePicker";
import { useAuth } from "@metlife-apac/react-hooks";
import { navigationRef } from "@metlife-one-nepal/app";

import {
  bulkInsert,
  insertIntoTables,
  selectAllReminderNotificationAlreadyScheduled,
  selectTables,
  tableEnum,
  updateTables,
  selectReminderNotificationByUserIdNType,
  deleteFromTables,
} from "../../options/sqliteDatabase";
import {
  deviceReminderLimit,
  generateTimeArrayForInterval,
  getDatesByWeekday,
  reminderEnum,
  removePrevAndSetNewReminders,
  triggerCancelLocalReminder,
} from "../../helper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import styles from "./EditDrinkWaterReminderStyles";

export const enableReminder = (
  newData,
  reminderId,
  setReminder,
  auth,
  cb = () => {
    navigationRef.current.navigate("HealthyPushReminder", {
      screen: "HealthyPushReminderList",
    });
  },
  onFalseCB = () => {}
) => {
  const {
    goal,
    startTime,
    endTime,
    startDate,
    hasEndDate,
    endDate,
    remind_even_if,
    interval,
    frequencyType,
  } = newData;

  // Mapping frequency type to meta-datas  Everyday => [], Weekend => [Sat, Sun]
  const days = [];

  // triggerFrequencyType is the data that will be sent to localNotification's repeatType
  const triggerFrequencyType = hasEndDate ? undefined : "week";

  let reminderDates = [];
  // getDatesBetweenWithTimeDuration is used to calculate dates
  //  reminderDates = getDatesBetweenWithTimeDuration(
  //   moment(startDate, "YYYY-MM-DD").toDate(),
  //   hasEndDate ? moment(endDate, "YYYY-MM-DD").toDate() : null,
  //   interval,
  //   days,
  //   moment(startTime, "hh:mm A").toDate(),
  //   moment(endTime, "hh:mm A").toDate()
  // );
  const theTimes = generateTimeArrayForInterval(
    moment(startTime, "hh:mm A").format("HH:mm:ss").toString(),
    moment(endTime, "hh:mm A").format("HH:mm:ss").toString(),
    interval
  );
  const schedule = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ].map((v) => {
    return {
      day: v,
      time: theTimes,
    };
  });

  let yearEndDate = moment(startDate, "YYYY-MM-DD").toDate();
  yearEndDate.setFullYear(yearEndDate.getFullYear() + 1);
  reminderDates = getDatesByWeekday(
    startDate,
    hasEndDate ? endDate : yearEndDate,
    schedule
  );

  if (reminderId === null) {
    // If there doesnot exist a reminderId, insert into water-intake-reminder table
    insertNotificationTable(
      newData,
      reminderDates,
      triggerFrequencyType,
      setReminder,
      cb,
      onFalseCB
    );
  } else {
    // If there exist a reminderId, update into water-intake-reminder table
    updateNotificationTable(
      newData,
      reminderDates,
      triggerFrequencyType,
      reminderId,
      setReminder,
      auth,
      cb,
      onFalseCB
    );
  }
};

export const disableReminder = async (reminderId, auth, cb = false) => {
  if (reminderId) {
    try {
      await updateTables(
        {
          is_enabled: 0,
        },
        {
          user_id: auth?.profile?.userName || "",
        },
        tableEnum.waterIntake
      );

      const response = await selectTables(
        tableEnum.reminderNotification,
        false,
        {
          user_id: auth?.profile?.userName || "",
          reminder_type: reminderEnum.drinkwater,
        }
      );

      if (Array.isArray(response) && response.length > 0) {
        triggerCancelLocalReminder(
          response.map((localNoti) => localNoti?.notification_id)
        );

        // Delete all the reminder by reminder_type (exercise) from reminder_notification table
        await updateTables(
          {
            notification_id: null,
          },
          {
            user_id: auth?.profile?.userName || "",
            reminder_type: reminderEnum.drinkwater,
          },
          tableEnum.reminderNotification
        );
        Toast.show({
          type: "success",
          text1: "Reminder disabled successfully",
        });
      }
      if (cb) {
        cb();
      }
    } catch (err) {
      Toast.show({
        type: "error",
        text1: "Failed to disable reminder",
      });
    }
  }
};

/**
 * Inserts
 * @param {Object} reminderData {username, reminderType, ...} Data need to be inserted in exercise-reminder-table and exercise-frequency-table
 * @param {Array} reminderDates ['2023-03-25 23:15:12','2023-03-26 23:15:12'] Datetime(string) that needs to be reschedule/schedule in notification-reminder table
 * @param {String} reminderRepeat 'day','week','single' Repeat Type used for localNotifcation's repeatType
 */
export const insertNotificationTable = async (
  reminderData,
  reminderDates,
  reminderRepeat,
  setReminder,
  cb = () => {
    navigationRef.current.navigate("HealthyPushReminder", {
      screen: "HealthyPushReminderList",
    });
  },
  onFalseCB = () => {}
) => {
  const {
    goal,
    username,
    reminderType,
    reminderDuration,
    endDate,
    startDate,
    startTime,
    endTime,
    remind_even_if,
    reminderFrequency,
    interval,
  } = reminderData;
  try {
    const endDateValue =
      reminderDuration === "Until specific end date" ? endDate : "";
    // insert into standup walk reminder
    const insertedReminderId = await insertIntoTables(
      {
        goal,
        user_id: username,
        start_date: startDate,
        end_date: endDateValue,
        is_enabled: 1,
        start_time: startTime,
        remind_even_if,
        end_time: endTime,
        interval,
      },
      tableEnum.waterIntake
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

    setReminder(true);
    Toast.show({
      type: "success",
      text1: "Reminder is successfully set.",
    });

    // update all notification_id with the schedule notificaiton id

    if (cb) {
      await bulkInsert(
        newReminderNotifications,
        tableEnum.reminderNotification
      );
      cb();
    } else {
      onFalseCB();
    }
    await removePrevAndSetNewReminders(username, deviceReminderLimit);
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
export const updateNotificationTable = async (
  reminderData,
  reminderDates,
  reminderRepeat,
  reminderId,
  setReminder,
  auth,
  cb = () => {
    navigationRef.current.navigate("HealthyPushReminder", {
      screen: "HealthyPushReminderList",
    });
  },
  onFalseCB = () => {}
) => {
  try {
    const {
      goal,
      username,
      reminderType,
      reminderDuration,
      endDate,
      startDate,
      startTime,
      endTime,
      remind_even_if,
      reminderFrequency,
      interval,
    } = reminderData;
    const endDateValue =
      reminderDuration === "Until specific end date" ? endDate : "";

    // Update stand up and walk reminder table
    await updateTables(
      {
        goal,
        start_date: startDate,
        end_date: endDateValue,
        is_enabled: 1,
        remind_even_if,
        start_time: startTime,
        end_time: endTime,
        interval,
      },
      {
        user_id: username,
        id: reminderId,
      },
      tableEnum.waterIntake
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
        scheduledNotification.map((localnotifi) => localnotifi?.notification_id)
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
      user_id: auth?.profile?.userName || "",
      reminder_type: reminderEnum.drinkwater,
      reminder_status: "",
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
    await bulkInsert(newReminderNotifications, tableEnum.reminderNotification);
    if (cb) {
      cb();
    } else {
      onFalseCB();
    }
    setReminder(true);
    Toast.show({
      type: "success",
      text1: "Reminder is successfully set.",
    });
    // Reschedule the reminders
    await removePrevAndSetNewReminders(username, deviceReminderLimit);
  } catch (err) {
    Toast.show({
      type: "error",
      text1: "Failed to set reminders!",
    });
  }
};
const EditDrinkWaterRemider = ({ navigation }) => {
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
      preferredDate: "",
      goal: 8,
    },
  });
  const values = watch();

  const [reminder, setReminder] = useState(null);
  const [sendReminderToogle, setSendReminderToogle] = useState(true);

  const [selectTimeInterval, setSelectTimeInterval] = useState();
  const [reminderDurationIndex, setReminderDurationIndex] = useState(null);

  const [showStartTime, setShowStartTime] = useState(false);
  const [showEndTime, setShowEndTime] = useState(false);

  const [iosStartDate, setIosStartDate] = useState(new Date());
  const [iosEndDate, setIosEndDate] = useState(new Date());

  const auth = useAuth();
  const [reminderId, setReminderId] = useState(null);

  const onToogleSwitch = () => setSendReminderToogle(!sendReminderToogle);

  const [userReminder, setUserReminder] = useState({});
  // Get data from the table to get any record present for the logged-in user (for editing)
  const checkAlreadyCreatedReminder = async () => {
    try {
      // Get data from table if any to prefill the data of the logged in user
      const response = await selectTables(tableEnum.waterIntake, false, {
        user_id: auth?.profile?.userName || "",
      });
      __DEV__ &&
        console.warn(
          "response",
          response,
          Array.isArray(response),
          response.length > 0,
          Array.isArray(response) && response.length > 0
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
          remind_even_if,
          interval,
          goal,
          user_id,
        } = response[0];
        setValue("goal", goal);
        setReminder(is_enabled === 1 ? 1 : null);
        setSendReminderToogle(remind_even_if);
        setUserReminder(response[0]);

        // setReminderFrequency(frequency);
        // setFrequencyIndex(
        //   frequency === "Everyday"
        //     ? 0
        //     : frequency === "Weekdays"
        //     ? 1
        //     : frequency === "Weekends"
        //     ? 2
        //     : 3
        // );

        __DEV__ && console.warn("reminderFrequency", frequency);
        setValue("reminderFrequency", frequency);
        __DEV__ && console.warn("remind_even_if", remind_even_if);
        setValue("remind_even_if", remind_even_if);
        __DEV__ && console.warn("preferredTime", interval?.toString());
        setValue("preferredTime", interval?.toString());
        __DEV__ && console.warn("startTime", start_time);
        setValue("startTime", start_time);
        __DEV__ && console.warn("endTime", end_time);
        setValue("endTime", end_time);
        __DEV__ && console.warn("startDate", start_date);
        setValue("startDate", start_date);
        setValue(
          "reminderDuration",
          end_date === "" ? "No end date" : "Until specific end date"
        );
        setValue("endDate", end_date);
        __DEV__ && console.warn("id", id);
        setReminderId(id);
        setReminderDurationIndex(end_date === "" ? 0 : 1);
      }
    } catch (err) {}
  };
  const handleApplyPress = (data) => {
    const startTime = moment(data?.startTime, "hh:mm A");
    const endTime = moment(data?.endTime, "hh:mm A");

    const diffMinutes = Math.abs(endTime.diff(startTime, "minutes"));
    if (diffMinutes < data?.preferredTime * 60) {
      Toast.show({
        type: "error",
        text1: `Time difference is less than ${data?.preferredTime} hour(s)`,
      });
      return;
    }

    const newData = {
      ...data,
      startDate: data?.startDate,
      startTime: data?.startTime,
      endDate: data?.endDate,
      endTime: data?.endTime,
      goal: data?.goal,
      frequencyType: data?.reminderFrequency,
      reminderType: reminderEnum.drinkwater,
      isEnabled: reminder,
      remind_even_if: sendReminderToogle,
      interval: data?.preferredTime,
      username: auth?.profile?.userName || "",
      hasEndDate: data?.reminderDuration === "Until specific end date",
    };

    enableReminder(newData, reminderId, setReminder, auth);
  };
  useEffect(() => {
    checkAlreadyCreatedReminder();
  }, []);

  const EditForm = () => (
    <>
      <Text style={styles.titleTxt}>Set Drink Water Reminder</Text>
      <View style={styles.margin}>
        <Controller
          control={control}
          render={({ field: { onChange, value } }, ...props) => {
            return (
              <ReminderDurationModal
                setOnselectDuration={setSelectTimeInterval}
                onselectDuration={selectTimeInterval}
                value={
                  value === undefined
                    ? ""
                    : value > 1
                    ? "Every " + value + " hours"
                    : "Every " + value + " hour"
                }
                errMsg={errors?.preferredTime?.message}
                placeHolder={"Reminder Time Interval (in hrs)"}
                data={[
                  { label: "Every 1 hour", value: 1 },
                  { label: "Every 2 hours", value: 2 },
                  { label: "Every 3 hours", value: 3 },
                ]}
                title={"Reminder Time Interval"}
                onDurationPressed={(value) => {
                  onChange(value);
                }}
                {...props}
              />
            );
          }}
          name="preferredTime"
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
                  />
                  {showStartTime && (
                    <TimePicker
                      testID="dateTimePicker-startTime"
                      accessibilityLabel="dateTimePicker-startTime"
                      time={
                        iosStartDate == null
                          ? value && moment(value, "hh:mm A").toDate()
                          : moment(iosEndDate).toDate()
                      }
                      onTimeArrayChange={(event, selectedTime) => {
                        setValue("endTime", undefined);
                        if (Platform.OS == "android") {
                          if (event.type === "set") {
                            setShowStartTime(false);
                            setShowEndTime(false);

                            onChange(moment(selectedTime).format("hh:mm A"));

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
                            moment(iosStartDate || new Date()).format("hh:mm A")
                          );
                        }
                      }}
                      onCancelTimePicker={() => setShowStartTime(false)}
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
                  />
                  {showEndTime && (
                    <TimePicker
                      testID="dateTimePicker-endTime"
                      accessibilityLabel="dateTimePicker-endTime"
                      minimumDate={
                        values?.startTime
                          ? moment(values?.startTime, "hh:mm A")
                              // .add(values?.preferredTime, "hours")
                              .toDate()
                          : new Date()
                      }
                      time={
                        iosEndDate == null
                          ? value && moment(value, "hh:mm A").toDate()
                          : moment(iosEndDate).toDate()
                      }
                      onTimeArrayChange={(event, selectedTime) => {
                        const getDate = values?.startTime
                          ? moment(values?.startTime, "hh:mm A").toDate()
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
                            setShowStartTime(false);

                            onChange(moment(selectedTime).format("hh:mm A"));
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
                            moment(iosEndDate || new Date()).format("hh:mm A")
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
      <CustomSwitch
        testID="remindme-evenif-btn"
        accessibilityLabel="remindme-evenif-btn"
        labelStyle={styles.switchLabel}
        CustomContainerStyle={styles.switchStyle1}
        label="Keep sending me reminder even if my daily goal is accomplished"
        onToggle={onToogleSwitch}
        isOn={sendReminderToogle}
        labelView={styles.labelView}
      />
      <View>
        <Text style={styles.titleTxt}>Reminder Duration</Text>
        <View style={styles.margin}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }, ...props) => {
              return (
                <DateSelector
                  testID="dateTimePicker-reminderDuration-startDate"
                  accessibilityLabel="dateTimePicker-reminderDuration-startDate"
                  value={value}
                  placeHolder={"Start Date"}
                  errMsg={errors?.preferredDate?.message}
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
                    testID="dateTimePicker-endDate"
                    accessibilityLabel="dateTimePicker-endDate"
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
                        : moment().clone().add(1, "year").format("YYYY-MM-DD")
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
    </>
  );
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.main, { paddingBottom: insets?.bottom || wp(4) }]}>
      <HeaderInnerPage
        title="Edit Reminder"
        showCloseButton={false}
        onPressBack={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        // contentContainerStyle={{ paddingBottom: hp(3) }}
      >
        <View style={styles.container}>{EditForm()}</View>
      </ScrollView>
      <Button
        testID="editdrinkwater-save-btn"
        accessibilityLabel="editdrinkwater-save-btn"
        text="Save"
        onPress={handleSubmit(handleApplyPress)}
        primary={true}
        whiteReversed={false}
        style={{
          marginHorizontal: wp(4),
        }}
      />
    </View>
  );
};

export default EditDrinkWaterRemider;
