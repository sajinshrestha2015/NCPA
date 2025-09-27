import React from "react";
import { View, Text, Image } from "react-native";
import PropTypes from "prop-types";

import styles from "./EditReminderToogleStyle";
import { Alarm } from "../assets";

import CustomSwitch from "@metlife-one/customswitch/CustomSwitch";

/**
 * @function EditReminderToogle is card to toogle which is shown in edit medicine reminder screen.
 * @param {Object} props
 * @returns {JSX.Element}
 */
const EditReminderToogle = ({
  title = "",
  onToggle = () => {},
  isOn,
  onPressEdit = () => {},
  description = "Everyday: 8:00 AM, 7:00 PM",
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.space}>
        <View style={styles.flex}>
          <Text style={styles.titleTxt}>{title}</Text>

          <View style={styles.row}>
            <Image
              resizeMode="contain"
              source={Alarm}
              style={styles.alarmIcon}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.timeTxt}>{description}</Text>
              <Text onPress={onPressEdit} style={styles.editTxt}>
                Edit
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.switchStyle1}>
          <CustomSwitch
            labelStyle={styles.switchLabel}
            onToggle={onToggle}
            isOn={isOn}
            labelView={styles.labelView}
          />
        </View>
      </View>
    </View>
  );
};

EditReminderToogle.propTypes = {
  title: PropTypes.string,
  onToggle: PropTypes.func,
  isOn: PropTypes.bool,
  onPressEdit: PropTypes.func,
};

export default EditReminderToogle;
