import React, { useState, useEffect, forwardRef } from "react";
import { Image, Pressable, Text, TextInput, View } from "react-native";
import PropTypes from "prop-types";
import moment from "moment";
import { ModalWithCalendar } from "@metlife-one/modalwithcalendar/src";
import { COLORS } from "@metlife-one/colors/src";
import { appointment } from "../../assets";
import { styles } from "./InputDatePicker.styles";

/**
 * @type React.ForwardRefRenderFunction<React.FunctionComponent, InputDatePickerPropTypes>
 */

const inputdatepicker = (
  {
    calenderStartDate = moment().subtract(30, "years").format("MM/DD/YYYY"),
    value,
    style = {},
    label = "Label",
    description = "",
    errorMessage = "",
    isError = false,
    isDisabled = false,
    onChange = (selectedDate = new Date()) => {},
    ...props
  },
  ref
) => {
  const insertedValue = value ? moment(value).format("MM/DD/YYYY") : null;
  const [date, setDate] = useState(insertedValue);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  useEffect(() => {
    setDate(insertedValue);
  }, [insertedValue]);

  return (
    <>
      <ModalWithCalendar
        height="60%"
        isVisible={isCalendarOpen}
        title={label}
        onDateChange={(d) => {
          setDate(d);
          onChange(moment(d, "MM/DD/YYYY"));
          setIsCalendarOpen(false);
        }}
        current={calenderStartDate}
        selected={date}
        onPressClose={() => setIsCalendarOpen(false)}
        onPressBackdrop={() => setIsCalendarOpen(false)}
      />
      <View style={style}>
        <View
          style={[
            styles.container,
            isError && styles.containerError,
            isDisabled && styles.containerDisabled,
          ]}
        >
          <Text style={[styles.labelDefault, date && styles.labelScaled]}>
            {label}
          </Text>
          <Pressable
            style={styles.wrapper}
            disabled={isDisabled}
            onPress={() => setIsCalendarOpen(true)}
          >
            <TextInput
              {...props}
              ref={ref}
              value={date}
              style={styles.input}
              cursorColor={COLORS.darkestgray}
              editable={false}
              pointerEvents="none"
            />
            <Image
              style={[styles.icon, isDisabled && styles.iconDisabled]}
              source={appointment}
            />
          </Pressable>
        </View>
        <View>
          {isError && errorMessage && (
            <Text style={styles.errorText}>{errorMessage}</Text>
          )}
          {description && (
            <Text style={styles.descriptionText}>{description}</Text>
          )}
        </View>
      </View>
    </>
  );
};

export const InputDatePicker = forwardRef(inputdatepicker);

const InputDatePickerPropTypes = {
  value: PropTypes.object,
  style: PropTypes.object,
  label: PropTypes.string,
  description: PropTypes.string,
  errorMessage: PropTypes.string,
  isError: PropTypes.bool,
  isDisabled: PropTypes.bool,
  onChange: PropTypes.func,
  calenderStartDate: PropTypes.any,
};

InputDatePicker.propTypes = InputDatePickerPropTypes;
