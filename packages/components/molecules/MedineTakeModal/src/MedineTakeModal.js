import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Text, View, Image, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import { Calendar, Medicine, Paper } from "../assets";
import styles from "./MedineTakeModalStyle";

import * as assets from "@metlife-one/assets";
import { Modal } from "@metlife-one/modal";
import { Button } from "@metlife-one/button";

/**
 * @function MedineTakeModal is a modal design to show wheather to take or untake medicine
 * @param {Object} props
 * @returns {JSX.Element}
 */
const MedineTakeModal = ({
  isVisible,
  title = "",
  onPressClose = () => {},

  onPressBackdrop = () => {},
  onPressSkip = () => {},
  onPressTake = () => {},
  rightTxt = "Take",
  leftTxt = "Skip",

  medicineName = "Paracetamol",
  scheduledTime = "08:00 AM, Today",
  strength = "250",
  units = "mg",
  dose = "1",
  instruction = "Take before a meal",
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View>
      <Modal
        title={title}
        isVisible={isVisible}
        onPressClose={onPressClose}
        onPressBackdrop={onPressBackdrop}
        customContainerStyle={{
          height: "auto",
          paddingBottom: insets?.bottom || wp(4),
        }}
      >
        <View style={styles.padding}>
          <Text style={styles.medicineName}>{medicineName}</Text>

          <View>
            <View style={styles.row}>
              <Image
                resizeMode="contain"
                source={Calendar}
                style={styles.icon}
              />
              <Text style={styles.styleTxt}>Scheduled for {scheduledTime}</Text>
            </View>
            <View style={styles.row}>
              <Image
                resizeMode="contain"
                source={Medicine}
                style={styles.icon}
              />
              <Text style={styles.styleTxt}>
                {strength}
                {strength ? ` ${units},` : ""} Take {dose}
              </Text>
            </View>
            {instruction ? (
              <View style={styles.row}>
                <Image
                  resizeMode="contain"
                  source={Paper}
                  style={styles.icon}
                />
                <Text style={styles.styleTxt}>{instruction}</Text>
              </View>
            ) : null}
          </View>

          <View style={styles.buttonView}>
            <Button
              testID={"medicinetakemodal-skip-btn"}
              text={leftTxt}
              primary={false}
              style={styles.buttonStyle}
              onPress={onPressSkip}
            />

            <Button
              testID={"medicinetakemodal-take/untake-btn"}
              text={rightTxt}
              style={styles.buttonStyle}
              onPress={onPressTake}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

MedineTakeModal.propTypes = {
  customStyle: PropTypes.object,
  onPress: PropTypes.func,
};

export default MedineTakeModal;
