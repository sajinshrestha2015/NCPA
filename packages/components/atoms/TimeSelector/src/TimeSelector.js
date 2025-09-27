import React, { useEffect, useState } from "react";
import { TouchableOpacity, Text, View, Image } from "react-native";
import PropTypes from "prop-types";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import * as assets from "@metlife-one/assets";
import { Modal } from "@metlife-one/modal";

import { clock } from "../assets";
import { styles } from "./TimeSelector.styles";
import moment from "moment";

const data = [
  { label: "Morning 07:30 AM - 12:00 PM", start: 0, end: 12, status: 1 },
  { label: "Afternoon 12:00 PM - 04:00 PM", start: 12, end: 16, status: 2 },
  { label: "Evening 04:00 PM - 08:00 PM", start: 16, end: 0, status: 3 },
];

const DateSelector = ({
  errMsg = "",
  placeHolder = "",
  title = "",
  value = "",
  disabled = false,
  gap = 24,
  serverTime = moment(),
  selectedDate = false,
  onTimePressed = () => {},
}) => {
  const insets = useSafeAreaInsets();

  const [openDateModal, setOpenDateModal] = useState(false);
  const [status, setStatus] = useState([1]);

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

  useEffect(() => {
    let now = serverTime;
    let acceptable = gap * 60 * 60;
    if (
      moment(`${selectedDate} 00:00:00`, "YYYY-MM-DD hh:mm:ss").unix() -
        now.unix() >
      acceptable
    ) {
      __DEV__ && console.log("Morning Enabled");
      setStatus([1, 2, 3]);
    } else if (
      moment(`${selectedDate} 12:00:00`, "YYYY-MM-DD hh:mm:ss").unix() -
        now.unix() >
      acceptable
    ) {
      __DEV__ && console.log("Afternoon Enabled");
      setStatus([2, 3]);
    } else {
      __DEV__ && console.log("Evening Enabled");
      setStatus([3]);
    }
  }, [selectedDate]);

  const handleOnPress = (time) => {
    setOpenDateModal(false);

    onTimePressed(time || "");
  };

  return (
    <>
      {selectedDate && (
        <View
          style={[
            styles.BorderLine,
            { borderBottomColor: getBorderBottomColor() },
          ]}
        >
          <TouchableOpacity
            style={styles.DropdownStyle}
            activeOpacity={0.8}
            onPress={() => setOpenDateModal(true)}
            disabled={disabled}
            testID="dateSelector-date-input"
            accessibilityLabel="dateSelector-date-input"
          >
            <View style={{ flexDirection: "column", paddingBottom: wp(1) }}>
              {value && <Text style={styles.focusedStyle}>{placeHolder}</Text>}

              {value ? (
                <Text style={styles.textStyle}>{value}</Text>
              ) : (
                <Text style={styles.placeHolder}>{placeHolder}</Text>
              )}
            </View>

            <Image style={styles.icon} source={clock} />
          </TouchableOpacity>
        </View>
      )}

      {errMsg && <Text style={styles.error}>{errMsg}</Text>}

      <Modal
        title={title}
        isVisible={openDateModal}
        onPressClose={() => setOpenDateModal(false)}
        onPressBackdrop={() => setOpenDateModal(false)}
        customContainerStyle={{
          height: "auto",
          paddingBottom: insets?.bottom || wp(4),
        }}
      >
        {data
          .filter((v) => status.includes(v.status))
          .map(({ label: time }, index) => {
            return (
              <View key={index}>
                <TouchableOpacity
                  style={[
                    styles.timeBoxStyle,
                    {
                      paddingTop: index === 0 ? wp(1) : wp(4),
                    },
                  ]}
                  onPress={() => handleOnPress(time)}
                  key={index}
                >
                  <Text style={styles.textStyle}>{time}</Text>
                </TouchableOpacity>

                <View style={styles.borderBottomStyle} />
              </View>
            );
          })}
      </Modal>
    </>
  );
};

DateSelector.propTypes = {
  errMsg: PropTypes.string,
  placeHolder: PropTypes.string,
  title: PropTypes.string,
  value: PropTypes.string,
  disabled: PropTypes.bool,
  onTimePressed: PropTypes.func,
};

export default DateSelector;
