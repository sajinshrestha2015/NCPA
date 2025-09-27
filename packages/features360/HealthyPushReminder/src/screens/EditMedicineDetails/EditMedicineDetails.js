import React, { useState, useEffect, useRef } from "react";
import {
  View,
  ScrollView,
  SafeAreaView,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
} from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { Controller, useForm } from "react-hook-form";

import styles from "./EditMedicineDetailsStyles";

import * as assets from "@metlife-one/assets";
import { HeaderInnerPage } from "@metlife-one/header/src";
import { ReminderDurationModal } from "@metlife-one/reminderdurationdodal";
import { DateSelector } from "@metlife-one/dateselector";
import CustomSwitch from "@metlife-one/customswitch/CustomSwitch";
import { ReminderFrequencyModal } from "@metlife-one/reminderfrequencymodal";
import { ShowCounter } from "@metlife-one/showcounter";
import { SelectIntakeDose } from "@metlife-one/selectintakedose";
import { TextInputController } from "@metlife-one/textinputcontroller";
import { Button } from "@metlife-one/button";

const EditMedicineReminder = ({ navigation }) => {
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
      preferredTimeInterval: "",
      reminderDuration: "",
      medicationName: "",
      strength: "",
      units: "",
    },
  });

  const [intakeCounter, setIntakeCounter] = useState(1);
  const [specificDays, setSpecificDays] = useState(1);

  const [reminderFrequency, setReminderFrequency] = useState("");
  const [reminderDays, setReminderDays] = useState([]);
  const [frequencyIndex, setFrequencyIndex] = useState(null);

  const reminderDurationData = [
    "No end date",
    "Until specific end date",
    "For specific no. of days",
  ];
  const [reminderDurationIndex, setReminderDurationIndex] = useState(null);

  const medicineformdata = [
    "Capsule",
    "Tablet",
    "Liquid",
    "Topical",
    "Cream",
    "Device",
    "Drops",
    "Form",
    "Gel",
    "Inhaler",
    "Injection",
    "Lotion",
    "Ointment",
    "Patch",
    "Powder",
    "Spray",
    "Suppository",
  ];
  const [selectMedicationForm, setSelectMedicationForm] = useState(null);

  const unitData = ["mg", "mcg", "g", "ml"];
  const [selectUnits, setSelectUnits] = useState(null);

  const [isToogle, setIsToogle] = useState(false);
  const onToogleSwitch = () => setIsToogle(!isToogle);

  const [remainingCount, setRemainingCount] = useState(0);
  const [instructions, setInstructions] = useState();

  const handleOnChangeText = (val) => {
    setRemainingCount(val.length);
    setInstructions(val);
  };

  const [trackTime, setTrackTime] = useState(["8:00 AM"]);

  const intakeToTime = (intakeCount) => {
    if (intakeCount === 1) {
      return ["8:00 AM"];
    }
    if (intakeCount === 2) {
      return ["8:00 AM", "7:00 PM"];
    }
    if (intakeCount === 3) {
      return ["8:00 AM", "3:00 PM", "10:00 PM"];
    }
    if (intakeCount === 4) {
      return ["8:00 AM", "1:00 PM", "6:00 PM", "11:00 PM"];
    }
  };

  const onPressRemove = () => {
    navigation.navigate("MedicineReminder", { type: false });
  };

  const onPressSave = () => {
    navigation.navigate("MedicineReminder", { type: true });
  };

  return (
    <View style={styles.main}>
      <HeaderInnerPage
        title="Edit Medicine"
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
                testID="editMedicineReminder-medicationName-input"
                accessibilityLabel="editMedicineReminder-medicationName-input"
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
                        data={medicineformdata}
                        value={value}
                        placeHolder={"Medication Form"}
                        title={"Medication Form"}
                        reminderDurationIndex={selectMedicationForm}
                        setReminderDurationIndex={setSelectMedicationForm}
                        errMsg={errors?.reminderDuration?.message}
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
                  control={control}
                  testID="editMedicineReminder-strength-input"
                  accessibilityLabel="editMedicineReminder-strength-input"
                  placeHolder={"Strength"}
                  //value={"hi"}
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
                        txtStyle={styles.unitTxt}
                        placeHolder={"Units"}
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
                  testID="editMedicineReminder-intake-instruction-input"
                  accessibilityLabel="editMedicineReminder-intake-instruction-input"
                  multiline={true}
                  style={[
                    styles.styleTxtInput,
                    {
                      borderColor:
                        remainingCount > 1000
                          ? assets.secondaryRedishColor
                          : assets.activePrimaryDarkColor,
                    },
                  ]}
                  value={instructions}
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
                        remainingCount > 100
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
                      value={"Everyday"}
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
            <ShowCounter
              title="Daily no. of intake"
              setValue={(count) => {
                const tempTime = intakeToTime(count);
                setTrackTime(tempTime);
                // __DEV__ && console.log(tempTime, "tempTime");
              }}
              counter={trackTime.length}
              totalLimit={3}
            />
          </View>
        </View>

        <View>
          {trackTime.map((item, index) => (
            <SelectIntakeDose
              intakeNum={index + 1}
              timeValue={item}
              onChange={(timeValue) => {
                setTrackTime((times) => {
                  times[index] = timeValue;
                  return [...times];
                });
              }}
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
                    data={reminderDurationData}
                    value={"No end date"}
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
      <View style={styles.buttonView}>
        <Button
          text={"Remove"}
          primary={false}
          style={styles.buttonStyle}
          onPress={onPressRemove}
        />

        <Button
          text={"Save Changes"}
          style={styles.buttonStyle}
          onPress={onPressSave}
        />
      </View>
    </View>
  );
};

export default EditMedicineReminder;
