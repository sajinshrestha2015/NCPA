import React, { useState } from "react";
import { TouchableOpacity, Text, View, Image } from "react-native";
import PropTypes from "prop-types";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Controller, useForm } from "react-hook-form";

import * as assets from "@metlife-one/assets";
import { Modal } from "@metlife-one/modal";
import { DateSelector } from "@metlife-one/dateselector";

import { dropdown } from "../assets";
import { styles } from "./ReminderDurationModal.styles";
import { isObject, isEmpty } from "lodash";

const ReminderDurationModal = ({
  errMsg = "",
  placeHolder = "",
  title = "title",
  value = "",
  disabled = false,
  data = ["No end date", "Until specific end date"],
  // selected = false,
  reminderDurationIndex = null,
  setReminderDurationIndex = () => {},
  onDurationPressed = () => {},
  txtStyle,
  ...props
}) => {
  const insets = useSafeAreaInsets();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    mode: "onSubmit",
    defaultValues: {
      preferredDate: "",
    },
  });

  const [openDurationModal, setOpenDurationModal] = useState(false);

  const getBorderBottomColor = () => {
    if (disabled) {
      return assets.neutralDarkestColor;
    }

    if (errMsg) {
      return assets.secondaryBerrishColor;
    } else {
      return assets.activePrimaryDarkColor;
    }
  };

  const handleOnPress = (duration, index) => {
    setOpenDurationModal(false);
    setReminderDurationIndex(index);
    onDurationPressed(duration || "");
  };

  return (
    <>
      <View
        style={[
          styles.BorderLine,
          { borderBottomColor: getBorderBottomColor() },
        ]}
      >
        <TouchableOpacity
          style={styles.DropdownStyle}
          activeOpacity={0.8}
          onPress={() => setOpenDurationModal(true)}
          disabled={disabled}
          testID={
            "duration-dateselector-date-input" +
            (!isEmpty(props?.testID) ? props?.testID : "")
          }
          accessibilityLabel={
            "duration-dateselector-date-input" +
            (!isEmpty(props?.testID) ? props?.testID : "")
          }
        >
          <View style={{ flexDirection: "column", paddingBottom: wp(1) }}>
            {value && <Text style={styles.focusedStyle}>{placeHolder}</Text>}

            {value ? (
              <Text style={[styles.textedStyle, txtStyle]}>{value}</Text>
            ) : (
              <Text style={styles.placeHolder}>{placeHolder}</Text>
            )}
          </View>

          <Image style={styles.icon} source={dropdown} />
        </TouchableOpacity>
      </View>

      {errMsg && <Text style={styles.error}>{errMsg}</Text>}

      <Modal
        title={title}
        isVisible={openDurationModal}
        onPressClose={() => setOpenDurationModal(false)}
        onPressBackdrop={() => setOpenDurationModal(false)}
        customContainerStyle={{
          height: "auto",
          paddingBottom: insets?.bottom || wp(4),
        }}
      >
        {data.map((duration, index) => {
          return (
            <View key={index}>
              <TouchableOpacity
                testID={props?.testID + "-" + index}
                accessibilityLabel={props?.testID + "-" + index}
                style={[styles.durationBoxStyle]}
                onPress={() =>
                  handleOnPress(
                    !isObject(duration) ? duration : duration?.value,
                    index
                  )
                }
                key={index}
              >
                <Text
                  style={
                    reminderDurationIndex === index
                      ? styles.listViewTitle
                      : styles.listTxt
                  }
                >
                  {!isObject(duration) ? duration : duration?.label}
                </Text>
              </TouchableOpacity>

              <View style={styles.borderBottomStyle} />
            </View>
          );
        })}
      </Modal>
    </>
  );
};

ReminderDurationModal.propTypes = {
  errMsg: PropTypes.string,
  placeHolder: PropTypes.string,
  title: PropTypes.string,
  value: PropTypes.any,
  disabled: PropTypes.bool,
  onDurationPressed: PropTypes.func,
};

export default ReminderDurationModal;
