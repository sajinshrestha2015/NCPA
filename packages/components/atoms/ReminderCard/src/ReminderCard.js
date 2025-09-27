import React from "react";
import PropTypes from "prop-types";
import { View, Text, TouchableOpacity, Image } from "react-native";
import moment from "moment";

import { next } from "../assets";
import styles from "./ReminderCardStyle";

/**
 * @function ReminderCard design to show different reminders.
 * @param {Object} props
 * @returns {JSX.Element}
 */
const ReminderCard = ({
  title = "title",
  description = "description",
  icon,
  onPress,
  customContainerStyle = {},
  reminderData = [
    {
      time: "2:00",
      name: ["Custom"],
    },
  ],
  label = "",
}) => {
  const ExerciseReminderData = () => {
    const time = reminderData?.time ? JSON.parse(reminderData?.time) : [];

    return (
      <>
        {reminderData?.name?.includes("Custom") ? (
          <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
            {Array.isArray(time) &&
              time?.map((tm, index) => (
                <Text key={index} style={styles.reminderTimeTxt}>
                  {tm?.day}:{" "}
                  {tm?.time
                    .map((nestedTime) => moment(nestedTime).format("hh:mm A"))
                    .join(", ")}{" "}
                </Text>
              ))}
          </View>
        ) : (
          <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
            <Text style={styles.reminderTimeTxt}>
              {reminderData?.name ? `${reminderData?.name}:` : ""}{" "}
              {Array.isArray(time) &&
                time?.map((tm) => moment(tm).format("hh:mm A")).join(", ")}
            </Text>
          </View>
        )}
      </>
    );
  };

  const StandupWalkReminder = () => {
    let reminderText = "";

    const { frequency, interval, start_time, end_time } = reminderData;

    const startTime = moment(start_time, "hh:mm A").format("hh:mm A");
    const endTime = moment(end_time, "hh:mm A").format("hh:mm A");

    if (frequency?.includes("Custom")) {
      const splitFrequency = frequency?.split(":");
      const days = splitFrequency[1].split(",");

      reminderText = `Every ${interval} hour${interval > 1 ? "s" : ""} ${
        Array.isArray(days) ? `${days.join(", ")}` : ""
      }: ${startTime} - ${endTime}`;
    } else {
      reminderText = `${frequency} ${interval} hour${
        interval > 1 ? "s" : ""
      }: ${startTime} - ${endTime}`;
    }

    return <Text style={styles.reminderTimeTxt}>{reminderText}</Text>;
  };

  const DrinkWaterReminder = () => {
    let reminderText = "";

    // goal INTEGER,
    // interval INTEGER,
    // start_time TEXT,
    // end_time TEXT,
    // start_date DATE,
    // end_date DATE,
    // is_enabled INTEGER,
    // remind_even_if BOOLEAN,
    // user_id TEXT)`,

    const { goal, interval, start_time, end_time } = reminderData;

    const startTime = moment(start_time, "hh:mm A").format("hh:mm A");
    const endTime = moment(end_time, "hh:mm A").format("hh:mm A");

    reminderText = `Every ${interval} hour${
      interval > 1 ? "s" : ""
    }: ${startTime} - ${endTime}`;

    return <Text style={styles.reminderTimeTxt}>{reminderText}</Text>;
  };

  const renderReminderDataView = () => {
    switch (label) {
      case "exercise":
        return <ExerciseReminderData />;
      case "standupWalk":
        return <StandupWalkReminder />;
      case "drinkWater":
        return <DrinkWaterReminder />;
      case "medicineIntake":
        return <></>;
      default:
        return <></>;
    }
  };

  return (
    <TouchableOpacity
      testID={label + "-btn"}
      onPress={onPress}
      style={[styles.reminderView, customContainerStyle]}
    >
      <View style={styles.row}>
        <Image resizeMode="contain" source={icon} style={styles.styleIcon} />

        <View style={styles.flexview}>
          <Text style={styles.titleTxt}>{title}</Text>
        </View>

        <Image resizeMode="contain" source={next} style={styles.nextIcon} />
      </View>
      <View style={styles.textWrap}>
        {reminderData === null ? (
          <Text style={styles.infoTxt}>{description}</Text>
        ) : (
          renderReminderDataView()
        )}
      </View>
    </TouchableOpacity>
  );
};

ReminderCard.propTypes = {
  customContainerStyle: PropTypes.object,
  title: PropTypes.string,
  infoTxt: PropTypes.string,
  icon: PropTypes.any,
};

export default ReminderCard;
