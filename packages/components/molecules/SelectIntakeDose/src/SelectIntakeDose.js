import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Text, View, Image, TouchableOpacity } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import moment from "moment";
import { Controller, useForm } from "react-hook-form";

import { Medicine } from "../assets";
import styles from "./SelectIntakeDoseStyle";

import * as assets from "@metlife-one/assets";
import { ShowCounter } from "@metlife-one/showcounter";
import { SetTime } from "@metlife-one/settime";
import TimePicker from "@metlife-one/timepicker/src/TimePicker";

/**
 * @function SelectIntakeDose design to select time and dose for medication reminder.
 * @param {Object} props
 * @returns {JSX.Element}
 */
const SelectIntakeDose = ({
  intakeNum = 1,
  timeValue = "08:00 AM",
  counterTitle = "Medication dose",
  onChange = () => {},
  onChangeMedicalDose = () => {},
  dose = 1,
  ...props
}) => {
  const [selectTime, setSelectTime] = useState(false);
  const [medicalDose, setMedicalDose] = useState(dose);
  const [iosDate, setIosDate] = useState(new Date());

  useEffect(() => {
    setMedicalDose(dose);
  }, [dose]);

  const handleChangeMedicalDose = (val) => {
    onChangeMedicalDose?.(val);
  };

  return (
    <>
      <View style={styles.container}>
        <View style={styles.row}>
          <Image resizeMode="contain" source={Medicine} style={styles.icon} />
          <Text style={styles.intakeTxt}>Intake {intakeNum}</Text>
        </View>

        <View style={styles.margin}>
          <SetTime
            placeHolder={"Intake Time"}
            onPress={() => setSelectTime(true)}
            value={timeValue}
            {...props}
          />

          {selectTime && (
            <TimePicker
              time={moment(timeValue, "HH:mm A").toDate()}
              onCancelTimePicker={() => setSelectTime(false)}
              showDateTime={selectTime}
              // onTimeArrayChange={(event, selectedTime) => {
              //   onChange(moment(selectedTime).format("hh:mm A"));
              //   setSelectTime(false);
              // }}
              onTimeArrayChange={(event, selectedTime) => {
                if (Platform.OS == "android") {
                  if (event.type === "set") {
                    onChange(moment(selectedTime).format("hh:mm A"));
                  }
                  setSelectTime(false);
                  return;
                }
                setIosDate(selectedTime);
              }}
              onCloseTimePicker={() => {
                setSelectTime(false);
                onChange(moment(iosDate).format("hh:mm A"));
              }}
            />
          )}
        </View>

        <ShowCounter
          title={counterTitle}
          setValue={handleChangeMedicalDose}
          counter={medicalDose}
          totalLimit={3}
        />
      </View>
      <View style={styles.gap} />
    </>
  );
};

SelectIntakeDose.propTypes = {
  onChange: PropTypes.func,
  intakeNum: PropTypes.number,
  counterTitle: PropTypes.string,
  onChangeMedicalDose: PropTypes.func,
  dose: PropTypes.number
};

export default SelectIntakeDose;
