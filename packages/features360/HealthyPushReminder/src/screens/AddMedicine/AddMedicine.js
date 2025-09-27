import React, { useEffect, useState } from "react";
import { View, ScrollView, Text, TextInput, Platform } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { Controller, useForm } from "react-hook-form";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import moment from "moment";
import Toast from "react-native-toast-message";
import { isEmpty } from "lodash";

import * as assets from "@metlife-one/assets";
import { HeaderInnerPage } from "@metlife-one/header";
import { ReminderDurationModal } from "@metlife-one/reminderdurationdodal";
import { DateSelector } from "@metlife-one/dateselector";
import CustomSwitch from "@metlife-one/customswitch/CustomSwitch";
import { ReminderFrequencyModal } from "@metlife-one/reminderfrequencymodal";
import { ShowCounter } from "@metlife-one/showcounter";
import { SelectIntakeDose } from "@metlife-one/selectintakedose";
import { TextInputController } from "@metlife-one/textinputcontroller";
import { Button } from "@metlife-one/button";
import { useAuth } from "@metlife-apac/react-hooks";

import {
  deviceReminderLimit,
  getInBetweenDatesWithEndDate,
  getInBetweenDatesWithoutEndDate,
  reminderEnum,
  removePrevAndSetNewReminders,
  triggerCancelLocalReminder,
  checkPermission,
} from "../../helper";
import {
  bulkInsert,
  deleteFromTables,
  insertIntoTables,
  selectAllReminderNotificationAlreadyScheduled,
  tableEnum,
  updateTables,
} from "../../options/sqliteDatabase";

import {
  medicineFormData,
  reminderDurationData,
  unitData,
} from "./addMedicine.data";

import styles from "./AddMedicineStyles";
import { SetTime } from "@metlife-one/settime";

/**
 * A constant defined to set the end date to specific date when "No end date" is selected. This can be changed as per requirement
 * Currently, the limit is 3 months from startDate.
 */
const noEndDateLimit = 3;

const defaultTime = [
  { time: "08:00 AM", dose: 1 },
  { time: "01:00 PM", dose: 1 },
  { time: "06:00 PM", dose: 1 },
  { time: "11:00 PM", dose: 1 },
];

const AddMedicine = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();

  const { profile } = useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    getValues,
  } = useForm({
    mode: "onSubmit",
    defaultValues: {
      reminderFrequency: "",
      reminderDuration: "",
      medicationName: "",
      startDate: moment().format("YYYY-MM-DD"),
      endDate: "",
      strength: "",
      units: "",
      medicationform: "",
    },
  });
  const [loading, setLoading] = useState(false);
  const [specificDays, setSpecificDays] = useState(0);
  const [reminderFrequency, setReminderFrequency] = useState("");
  const [reminderDays, setReminderDays] = useState([]);
  const [frequencyIndex, setFrequencyIndex] = useState(null);
  const [reminderDurationIndex, setReminderDurationIndex] = useState(null);
  const [selectMedicationForm, setSelectMedicationForm] = useState(null);
  const [selectUnits, setSelectUnits] = useState(null);
  const [isToogle, setIsToogle] = useState(false);
  const [remainingCount, setRemainingCount] = useState(0);
  const [instruction, setInstruction] = useState("");
  const [trackTime, setTrackTime] = useState([{ time: "08:00 AM", dose: 1 }]);
  const [reminderId, setReminderId] = useState(null);

  useEffect(() => {
    const selectedMedicine = route?.params?.medicine;

    if (selectedMedicine) {
      setReminderId(selectedMedicine?.medicine_reminder_id);
      setValue("reminderFrequency", selectedMedicine?.name);
      setValue("medicationName", selectedMedicine?.medication_name);
      setValue("medicationform", selectedMedicine?.form);
      setValue(
        "strength",
        selectedMedicine?.strength === 0
          ? ""
          : JSON.stringify(selectedMedicine?.strength)
      );
      setValue("units", selectedMedicine?.units);

      selectedMedicine?.duration_start &&
        setValue(
          "startDate",
          moment(selectedMedicine?.duration_start).toDate()
        );

      selectedMedicine?.duration_end &&
        setValue("endDate", moment(selectedMedicine?.duration_end).toDate());

      setReminderFrequency(selectedMedicine?.name);

      if (selectedMedicine?.reminder_duration === reminderDurationData[0]) {
        setReminderDurationIndex(0);
        setValue("reminderDuration", reminderDurationData[0]);
      } else if (
        selectedMedicine?.reminder_duration === reminderDurationData[1]
      ) {
        setReminderDurationIndex(1);
        setValue("reminderDuration", reminderDurationData[1]);
      } else {
        setReminderDurationIndex(2);
        setValue("reminderDuration", reminderDurationData[2]);
      }

      if (
        selectedMedicine?.strength !== 0 ||
        selectedMedicine?.units !== "" ||
        selectedMedicine?.form !== ""
      ) {
        setIsToogle(true);
      }

      setTrackTime(JSON.parse(selectedMedicine?.time));

      const customDays = JSON.parse(selectedMedicine?.custom_days) || [];
      setReminderDays(
        customDays?.map((d) => {
          return { day: d };
        }) || []
      );

      setSpecificDays(selectedMedicine.noOfDays);
      setInstruction(selectedMedicine?.instruction);
      setRemainingCount(selectedMedicine?.instruction?.length || 0);
      setFrequencyIndex(selectedMedicine?.name === "Everyday" ? 0 : 1);
    }
  }, [route]);

  const onToogleSwitch = () => {
    setIsToogle(!isToogle);
    setValue("medicationform", "");
    setValue("strength", "");
    setValue("units", "");
    setInstruction("");
  };

  const handleOnChangeText = (val) => {
    setRemainingCount(val.length);
    setInstruction(val);
  };

  // const intakeToTime = (intakeCount) => {
  //   if (intakeCount === 1) {
  //     return [{ time: "08:00 AM", dose: 1 }];
  //   }
  //   if (intakeCount === 2) {
  //     return [
  //       { time: "08:00 AM", dose: 1 },
  //       { time: "07:00 PM", dose: 1 },
  //     ];
  //   }
  //   if (intakeCount === 3) {
  //     return [
  //       { time: "08:00 AM", dose: 1 },
  //       { time: "03:00 PM", dose: 1 },
  //       { time: "10:00 PM", dose: 1 },
  //     ];
  //   }
  //   if (intakeCount === 4) {
  //     return [
  //       { time: "08:00 AM", dose: 1 },
  //       { time: "01:00 PM", dose: 1 },
  //       { time: "06:00 PM", dose: 1 },
  //       { time: "11:00 PM", dose: 1 },
  //     ];
  //   }
  // };

  const handleIntakeChange = (intakeCount, type) => {
    if (type === "+") {
      setTrackTime([...trackTime, defaultTime[intakeCount - 1]]);
    } else {
      let newTrackTime = [...trackTime];
      newTrackTime.pop();
      setTrackTime(newTrackTime);
    }
  };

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
      endDate,
      startDate,
      reminderFrequency,
      medicationName,
      strength,
      units,
      medicationform,
      days,
    } = reminderData;
    try {
      const insertedReminderId = await insertIntoTables(
        {
          user_id: username,
          medication_name: medicationName,
          strength: strength === "" ? 0 : Number(strength),
          units: units,
          form: medicationform,
          dose: trackTime.length,
          noOfDays: reminderDurationIndex === 2 ? specificDays : 0,
          duration_start: startDate,
          duration_end: endDate,
          instruction,
          is_enabled: 1,
          reminder_duration: reminderDurationData[reminderDurationIndex],
        },
        tableEnum.medicineIntake
      );
      await insertIntoTables(
        {
          name: reminderFrequency,
          time: JSON.stringify(trackTime),
          medicine_reminder_id: insertedReminderId,
          custom_days: JSON.stringify(days),
        },
        tableEnum.medicineIntakeFrequency
      );

      // Bulk insert the new reminders in reminder_notification table
      const newReminderNotifications = reminderDates.map((dts) => {
        return {
          reminder_id: insertedReminderId,
          notification_id: "",
          date_time: dts,
          reminder_type: reminderType,
          description: `Its time to take your ${moment(dts).format(
            "hh:mm A"
          )} medicine`,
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
      Toast.show({
        type: "error",
        text1: "Failed to set reminders!",
      });
    }

    setLoading(false);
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

    try {
      const {
        username,
        reminderType,
        endDate,
        startDate,
        reminderFrequency,
        medicationName,
        strength,
        units,
        medicationform,
        days,
      } = payload;

      // Update exercise reminder table
      await updateTables(
        {
          medication_name: medicationName,
          strength: strength === "" ? 0 : Number(strength),
          units: units,
          form: medicationform,
          instruction,
          dose: trackTime.length,
          noOfDays: reminderDurationIndex === 2 ? specificDays : 0,
          duration_start: startDate,
          duration_end: endDate,
          is_enabled: 1,
          reminder_duration: reminderDurationData[reminderDurationIndex],
        },
        {
          user_id: username,
          id: reminderId,
        },
        tableEnum.medicineIntake
      );

      // Update exercise frequency table
      await updateTables(
        {
          time: JSON.stringify(trackTime),
          name: reminderFrequency,
          custom_days: JSON.stringify(days),
        },
        {
          medicine_reminder_id: reminderId,
        },
        tableEnum.medicineIntakeFrequency
      );

      // Delete the previous reminder by reminder_type (exercise) from reminder_notification table
      await deleteFromTables(
        tableEnum.reminderNotification,
        {
          user_id: username,
          reminder_type: reminderEnum.medicineIntake,
          reminder_id: reminderId,
          reminder_status: "",
        },
        `strftime('%s', date_time) > strftime('%s',  datetime('now'), 'localtime')`
      );

      // Bulk insert the new reminders in reminder_notification table
      const newReminderNotifications = reminderDates.map((dts) => {
        return {
          reminder_id: reminderId,
          notification_id: "",
          date_time: dts,
          reminder_type: reminderType,
          description: `Its time to take your ${moment(dts).format(
            "hh:mm A"
          )} medicine`,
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

      navigation.pop();
    } catch (err) {
      Toast.show({
        type: "error",
        text1: "Failed to update reminders!",
      });
    }

    setLoading(false);
  };

  const enableReminder = (newData) => {
    const { hasEndDate, frequencyType, days } = newData;

    const newDays = frequencyType === "Everyday" ? [] : days;
    // triggerFrequencyType is the data that will be sent to localNotification's repeatType
    const triggerFrequencyType = hasEndDate
      ? undefined
      : frequencyType === "Everyday"
      ? "day"
      : "week";

    // if (hasEndDate) {
    //   // getInBetweenDatesWithEndDate will return an array of datetime(string) to be entered in reminder table
    //   reminderDates = getInBetweenDatesWithEndDate(newData, newDays);
    // } else {
    //   // getInBetweenDatesWithoutEndDate will return an array of datetime(string) to be entered in reminder table
    //   reminderDates = getInBetweenDatesWithoutEndDate(newData, newDays);
    // }

    let reminderDates = getInBetweenDatesWithEndDate(newData, newDays);

    if (reminderId === null) {
      // If there doesnot exist a reminderId, insert into medicine-reminder table
      insertNotificationTable(newData, reminderDates, triggerFrequencyType);
    } else {
      // If there exist a reminderId, update into medicine-reminder table
      updateNotificationTable(newData, reminderDates, triggerFrequencyType);
    }
  };

  const handleApplyPress = (data) => {
    try {
      const hasEmptyTime = trackTime.some(
        (obj) => obj.time === null || obj.time === ""
      );

      let newEndDate;
      /**
       * if "No end date" is selected, set the endDate to 3 months from the startDate (i.e startDate = 2023-08-24 then, endDate = 2023-11-24). This can be changed to 1 year or any end date as per requirement
       * @author Shreejala Tuladhar
       */
      if (reminderDurationIndex === 0) {
        newEndDate = data?.startDate
          ? moment(data.startDate, "YYYY-MM-DD")
              .add(noEndDateLimit, "month")
              .format("YYYY-MM-DD")
          : "";
      } else if (reminderDurationIndex === 2) {
        newEndDate = data?.startDate
          ? moment(data.startDate, "YYYY-MM-DD")
              .add(specificDays, "days")
              .format("YYYY-MM-DD")
          : "";
      } else {
        newEndDate = data?.endDate || "";
      }

      const checkIfSpecificNoOfDays =
        reminderDurationIndex === 2 && specificDays === 0;

      if (hasEmptyTime || checkIfSpecificNoOfDays) {
        return;
      } else {
        setLoading(true);

        const newData = {
          ...data,
          username: profile?.userName || "",
          reminderType: reminderEnum.medicineIntake,
          frequencyType: reminderFrequency,
          time: trackTime.map((t) => moment(t.time, "hh:mm A").toDate()),
          days: reminderDays.map((d) => d.day),
          hasEndDate: reminderDurationIndex !== 0,
          endDate: newEndDate,
        };
        enableReminder(newData);
      }

      // setTimeout(() => {
      //   setLoading(false);
      // }, 1000);
    } catch (e) {
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    }
  };

  const handleOnChangeTime = (time, index) => {
    let newTrackTime = [...trackTime];
    newTrackTime[index] = { ...newTrackTime[index], time };
    setTrackTime(newTrackTime);
  };

  const handleOnChangeDose = (dose, index) => {
    let newTrackTime = [...trackTime];
    newTrackTime[index] = { ...newTrackTime[index], dose };
    setTrackTime(newTrackTime);
  };

  const handleRemoveReminder = async () => {
    try {
      await deleteFromTables(tableEnum.medicineIntake, { id: reminderId });
      await deleteFromTables(tableEnum.medicineIntakeFrequency, {
        medicine_reminder_id: reminderId,
      });
      await deleteFromTables(tableEnum.reminderNotification, {
        reminder_type: reminderEnum.medicineIntake,
        reminder_id: reminderId,
      });

      await removePrevAndSetNewReminders(
        profile?.userName,
        deviceReminderLimit
      );

      Toast.show({
        type: "success",
        text1: "Reminder removed successfully.",
      });

      navigation.pop();
    } catch (err) {
      Toast.show({
        type: "error",
        text1: "Failed to remove reminder.",
      });
    }
  };

  return (
    <View style={[styles.main, { paddingBottom: insets?.bottom || wp(4) }]}>
      <HeaderInnerPage
        title={`${reminderId === null ? "Add" : "Edit"} Medicine`}
        showCloseButton={false}
        onPressBack={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: hp(3) }}
      >
        <View style={styles.container}>
          <View>
            <Text style={styles.titleTxt}>Medication Details</Text>

            <View style={styles.margin}>
              <TextInputController
                control={control}
                testID="addmedicine-medicationName-input"
                accessibilityLabel="addmedicine-medicationName-input"
                placeHolder={"Medication Name"}
                errMsg={errors.medicationName?.message}
                returnKeyType="next"
                onSubmitEditing={() => setFocus("medicationName")}
                fieldName="medicationName"
                validationRules={{
                  required: {
                    value: true,
                    message: "This field is required.",
                  },
                }}
              />
            </View>
          </View>

          <CustomSwitch
            testID="addmedicine-toogle-switch"
            accessibilityLabel="addmedicine-toogle-switch"
            labelStyle={styles.switchLabel}
            CustomContainerStyle={styles.switchStyle1}
            label={
              isToogle
                ? "Fill in optional medication details\nsuch as medication form strength,\nunit and intake instructions."
                : "Optional medication details"
            }
            onToggle={onToogleSwitch}
            isOn={isToogle}
            labelView={styles.labelView}
          />

          {isToogle && (
            <View>
              <View style={styles.margin}>
                <Controller
                  control={control}
                  render={({ field: { onChange, value } }, ...props) => {
                    return (
                      <ReminderDurationModal
                        data={medicineFormData}
                        value={value}
                        placeHolder={"Medication Form"}
                        title={"Medication Form"}
                        reminderDurationIndex={selectMedicationForm}
                        setReminderDurationIndex={setSelectMedicationForm}
                        errMsg={errors?.medicationform?.message}
                        onDurationPressed={onChange}
                        {...props}
                      />
                    );
                  }}
                  name="medicationform"
                  rules={{
                    required: {
                      value: true,
                      message: "This field is required.",
                    },
                  }}
                />
              </View>

              <View style={styles.margin}>
                <TextInputController
                  keyboardType="number-pad"
                  control={control}
                  testID="addmedicine-strength-input"
                  accessibilityLabel="addmedicine-strength-input"
                  placeHolder={"Strength"}
                  errMsg={errors.strength?.message}
                  returnKeyType="next"
                  onSubmitEditing={() => setFocus("strength")}
                  fieldName="strength"
                  validationRules={{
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
                        data={unitData}
                        value={value}
                        placeHolder={"Units"}
                        txtStyle={styles.unitTxt}
                        reminderDurationIndex={selectUnits}
                        setReminderDurationIndex={setSelectUnits}
                        errMsg={errors?.units?.message}
                        title={"Units"}
                        onDurationPressed={onChange}
                        {...props}
                      />
                    );
                  }}
                  name="units"
                  rules={{
                    required: {
                      value: true,
                      message: "This field is required.",
                    },
                  }}
                />
              </View>

              <View>
                <TextInput
                  testID="medicationintake-instruction-input"
                  accessibilityLabel="medicationintake-instruction-input"
                  multiline={true}
                  style={[
                    styles.styleTxtInput,
                    {
                      borderColor:
                        remainingCount >= 100
                          ? assets.secondaryRedishColor
                          : assets.activePrimaryDarkColor,
                    },
                  ]}
                  value={instruction}
                  onChangeText={(text) => handleOnChangeText(text)}
                  maxLength={100}
                  placeholder="Medication Intake Instructions"
                  placeholderTextColor={assets.neutralDarkestColor}
                />
                <Text
                  style={[
                    styles.modalChTxt,
                    {
                      color:
                        remainingCount >= 100
                          ? assets.secondaryRedishColor
                          : assets.neutralDarkestColor,
                    },
                  ]}
                >
                  {`${
                    remainingCount <= 100 ? 100 - remainingCount : 0
                  }/100 characters left`}
                </Text>
              </View>
            </View>
          )}

          <View>
            <Text style={styles.titleTxt}>Set Medication Reminder</Text>

            <View style={styles.margin}>
              <Controller
                control={control}
                render={({ field: { onChange, value } }, ...props) => {
                  return (
                    <ReminderFrequencyModal
                      data={["Everyday"]}
                      showCustomSubTxt={false}
                      showTimerView={false}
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
                  validate: (v) => {
                    if (v === "Custom" && reminderDays.length === 0) {
                      return "Please select days to set reminder.";
                    }
                  },
                }}
              />
            </View>

            <ShowCounter
              title="Daily no. of intake"
              setValue={handleIntakeChange}
              counter={trackTime.length}
              totalLimit={3}
            />
          </View>
        </View>

        <View style={styles.gap} />

        <View>
          {trackTime.map((item, index) => (
            <SelectIntakeDose
              key={index}
              intakeNum={index + 1}
              timeValue={item.time}
              dose={item.dose}
              onChange={(timeValue) => {
                handleOnChangeTime(timeValue, index);
              }}
              onChangeMedicalDose={(dose) => handleOnChangeDose(dose, index)}
              testID={"addMedicine-intake-doseinput- " + index}
              accessibilityLabel={"addMedicine-intake-doseinput- " + index}
            />
          ))}
        </View>

        <View style={styles.container}>
          <Text style={styles.titleTxt}>Reminder Duration</Text>

          <View style={styles.margin}>
            <Controller
              control={control}
              render={({ field: { onChange, value } }, ...props) => {
                return (
                  <DateSelector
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
                    testID="until-duration"
                    accessibilityLabel="until-duration"
                    data={reminderDurationData}
                    value={value}
                    placeHolder={"Reminder Duration"}
                    reminderDurationIndex={reminderDurationIndex}
                    setReminderDurationIndex={setReminderDurationIndex}
                    errMsg={errors?.reminderDuration?.message}
                    title={"Reminder Duration"}
                    onDurationPressed={(val) => {
                      onChange(val);
                      setValue("endDate", "");
                      setSpecificDays(
                        val === "For specific no. of days" ? 1 : 0
                      );
                    }}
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
                        getValues()?.startDate !== ""
                          ? moment(getValues()?.startDate).format("YYYY-MM-DD")
                          : moment().format("YYYY-MM-DD")
                      }
                      maxDate={
                        getValues()?.startDate !== ""
                          ? moment(getValues()?.startDate)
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

          {reminderDurationIndex === 2 && (
            <View style={styles.margin}>
              <ShowCounter
                title="No. of days"
                setValue={setSpecificDays}
                counter={specificDays}
                totalLimit={6}
              />
            </View>
          )}
        </View>
      </ScrollView>

      {reminderId === null ? (
        <Button
          loading={loading}
          disabled={loading}
          testID="addmedicine-save-btn"
          accessibilityLabel="addmedicine-save-btn"
          text="Save"
          onPress={handleSubmit(handleApplyPress)}
          primary={true}
          whiteReversed={false}
          style={{
            marginHorizontal: wp(4),
          }}
        />
      ) : (
        <View style={styles.buttonView}>
          <Button
            text={"Remove"}
            primary={false}
            style={styles.buttonStyle}
            onPress={handleRemoveReminder}
          />

          <Button
            loading={loading}
            disabled={loading}
            testID="addmedicine-save-btn"
            accessibilityLabel="addmedicine-save-btn"
            text="Save Changes"
            onPress={handleSubmit(handleApplyPress)}
            primary={true}
            whiteReversed={false}
            style={styles.buttonStyle}
          />
        </View>
      )}
    </View>
  );
};

export default AddMedicine;
