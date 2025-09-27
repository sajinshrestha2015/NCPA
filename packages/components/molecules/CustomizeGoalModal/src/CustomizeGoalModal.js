import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import PropTypes from "prop-types";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import * as assets from "@metlife-one/assets";
import { Modal } from "@metlife-one/modal";

import { styles } from "./CustomizeGoalModal.styles";
import { Add, AddDisable, Minus, MinusDisable } from "../assets";
import { Button } from "@metlife-one/button/src";

const CustomizeGoalModal = ({
  showModal = false,
  clickHandler,
  title = "Text",
  description = "",
  onPress = () => {},
  goal = 1,
  ...props
}) => {
  const insets = useSafeAreaInsets();
  const [value, setValue] = useState(goal);
  useEffect(() => {
    setValue(goal);
  }, [goal]);

  return (
    <Modal
      title={title}
      isVisible={showModal}
      onPressClose={clickHandler}
      onPressBackdrop={clickHandler}
      customContainerStyle={{
        height: "auto",
        paddingBottom: insets?.bottom || wp(4),
      }}
      {...props}
    >
      <View style={styles.container}>
        <View style={styles.spaceView}>
          <Text style={styles.styleTxt}>Daily Limit (glasses)</Text>

          <View>
            <View style={styles.row}>
              <TouchableOpacity
                testID="customizeGoal-minus-btn"
                accessibilityLabel="customizeGoal-minus-btn"
                activeOpacity={0.8}
                onPress={() => {
                  if (value >= 2) {
                    setValue(value - 1);
                  }
                }}
              >
                <Image
                  resizeMode="contain"
                  source={value >= 2 ? Minus : MinusDisable}
                  style={styles.icon}
                />
              </TouchableOpacity>
              <View style={styles.valueView}>
                <Text style={styles.valueTxt}>{value}</Text>
              </View>

              <TouchableOpacity
                testID="customizeGoal-plus-btn"
                accessibilityLabel="customizeGoal-plus-btn"
                activeOpacity={0.8}
                onPress={() => {
                  if (value <= 7) {
                    setValue(value + 1);
                  }
                }}
              >
                <Image
                  resizeMode="contain"
                  source={value <= 7 ? Add : AddDisable}
                  style={styles.icon}
                />
              </TouchableOpacity>
            </View>

            <Text style={styles.styleTxt1}>
              {value} glasses = {value * 250} ml
            </Text>
          </View>
        </View>

        <Button
          testID="button-customize-goal-save"
          accessibilityLabel="button-customize-goal-save"
          text="Save"
          onPress={() => {
            onPress(value);
          }}
          style={styles.btn}
        />
      </View>
    </Modal>
  );
};

CustomizeGoalModal.propTypes = {
  title: PropTypes.string,
  showModal: PropTypes.bool,
  description: PropTypes.string,
  clickHandler: PropTypes.func,
  onPress: PropTypes.func,
};

export default CustomizeGoalModal;
