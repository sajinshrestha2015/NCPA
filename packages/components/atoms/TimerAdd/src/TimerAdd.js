import React, { useEffect, useState } from "react";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import PropTypes from "prop-types";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Platform,
} from "react-native";
import moment from "moment";

import styles from "./TimerAddStyle";
import { Time } from "../assets";

import { TimePicker } from "@metlife-one/timepicker";
import * as assets from "@metlife-one/assets";
import Toast from "react-native-toast-message";
import { createUniqueArrayWithoutSeconds } from "@metlife-one/healthypushreminder";

/**
 * @function AddView design to show add timer view used in several screens.
 * @param {Object} props
 * @returns {JSX.Element}
 */
const TimerAdd = ({
  title = "title",
  customContainerStyle = {},
  showTitle = true,
  onclickOnpress = () => {},
  updateTimeData = () => {},
  time = [],
}) => {
  // const [timeData, setTimeData] = useState([]);
  const [selectTimePicker, setSelectTimePicker] = useState(false);
  const [editable, setEditable] = useState(false);
  const [selectedTime, setSelectedTime] = useState({
    index: Array.isArray(time) ? time.length : 0,
    value: new Date(),
  });

  // useEffect(() => {
  //   setTimeData(time || []);
  // }, [time]);

  const onPressHandler = () => {
    onclickOnpress();
    setEditable(false);
    setSelectTimePicker(true);
    setSelectedTime({
      index: Array.isArray(time) ? time.length : 0,
      value: new Date(),
    });
  };
  const [iosDate, setIOSDate] = useState(new Date());
  const handleTimeArrayChange = (event, date, platform = Platform.OS) => {
    if (platform === "android") {
      setSelectTimePicker(false);
    }

    let newTimeArray = [...time];
    __DEV__ && console.log(selectedTime.index, "selectedTime.index");
    if (selectedTime.index !== "") {
      if (event.type === "dismissed") {
        __DEV__ && console.log(newTimeArray, "newTimeArray akjdkja");

        newTimeArray.splice(selectedTime.index, 1);
        __DEV__ && console.log(newTimeArray, "newTimeArray");
      } else {
        newTimeArray[selectedTime.index] = date;
      }
    } else {
      newTimeArray.length < 3 && newTimeArray.push(date);
    }

    // setTimeData(newTimeArray);
    if (platform == "android") {
      if (
        createUniqueArrayWithoutSeconds(newTimeArray).length ==
        newTimeArray.length
      ) {
        updateTimeData(createUniqueArrayWithoutSeconds(newTimeArray));
      } else {
        Toast.show({ text1: "Time already exist on the list", type: "error" });
      }
    } else {
      setIOSDate(date);
    }
  };
  return (
    <>
      <View
        style={{
          borderColor: assets.neutralDarkColor,
          marginTop: showTitle ? wp(5) : wp(4),
          borderBottomWidth: showTitle ? 1.5 : 0,
          paddingBottom: showTitle ? hp(2) : 0,
        }}
      >
        {showTitle && (
          <Text
            style={{
              fontFamily: assets.fontFamily.NotoSans.Regular,
              fontSize: assets.fontSizes.h4,
              color: assets.textLighterColor,
            }}
          >
            {title}
          </Text>
        )}

        <View style={{ flexDirection: "row" }}>
          {Array.isArray(time) &&
            time.map((time, index) => {
              return (
                <TouchableOpacity
                  onPress={() => {
                    setSelectedTime({
                      index,
                      value: time,
                    });
                    setSelectTimePicker(true);
                    setEditable(true);
                  }}
                  key={index}
                  style={[
                    styles.timeView,
                    { marginTop: showTitle ? hp(1.5) : 0 },
                  ]}
                >
                  <Text style={styles.timeTxt}>
                    {moment(time).format("hh:mm A")}
                  </Text>
                </TouchableOpacity>
              );
            })}

          {Array.isArray(time) && time.length < 3 && (
            <TouchableOpacity
              onPress={onPressHandler}
              style={[
                styles.container,
                { marginTop: showTitle ? hp(1.5) : 0 },
                customContainerStyle,
              ]}
            >
              <Image
                resizeMode="contain"
                source={Time}
                style={styles.styleIcon}
              />
              <Text style={styles.styleTxt}>Add time</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {selectTimePicker && (
        <TimePicker
          negativeButtonLabel={editable ? "Delete" : "Cancel"}
          time={moment(selectedTime?.value).toDate()}
          showDateTime={selectTimePicker}
          array={true}
          onTimeArrayChange={handleTimeArrayChange}
          onCloseTimePicker={() => {
            if (Platform.OS == "ios") {
              handleTimeArrayChange({ type: "set" }, iosDate, "android");
            }
            setSelectTimePicker(false);
          }}
          onDeleteTimePicker={() => {
            Toast.show({ text1: "Deleted successfully", type: "success" });
            let newTimeArray = [...time];
            newTimeArray.splice(selectedTime.index, 1);
            updateTimeData(newTimeArray);
            setSelectTimePicker(false);
          }}
          onCancelTimePicker={() => {
            let newTimeArray = [...time];
            newTimeArray.splice(selectedTime.index, 1);
            updateTimeData(newTimeArray);
            setSelectTimePicker(false);
          }}
        />
      )}
    </>
  );
};

TimerAdd.propTypes = {
  title: PropTypes.string,
  customContainerStyle: PropTypes.object,
  showTitle: PropTypes.bool,
  onPress: PropTypes.func,
  updateTimeData: PropTypes.func,
};

export default TimerAdd;
