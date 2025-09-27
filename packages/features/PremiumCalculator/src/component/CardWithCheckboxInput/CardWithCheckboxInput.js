import React, { forwardRef, useEffect, useState, useContext } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import PropTypes from "prop-types";
import LinearGradient from "react-native-linear-gradient";
import { Checkbox } from "@metlife-one/metlife-one-checkbox";
import { InputCurrency } from "@metlife-one/input";
import { COLORS } from "@metlife-one/colors/src";
import { styles } from "./CardWithCheckboxInput.styles";

const cardwithcheckboxinput = (
  {
    style,
    value,
    title = "Title",
    description = "Description",
    buttonText = "View more",
    onPressButtonText = () => {},
    inputLabel = "",
    inputDescription = "",
    inputErrorMessage = "",
    isDisabled = false,
    isError = false,
    isInputError = false,
    isInputDisabled = false,
    isInputFieldDisabled = false,
    onChange = (cardValue, inputValue) => {},
  },
  ref
) => {
  const [isChecked, setIsChecked] = useState(false);
  const [cardValue, setCardValue] = useState(null);
  const [cardInputValue, setCardInputValue] = useState(null);

  useEffect(() => {
    onChange(cardValue, cardInputValue);
  }, [cardValue, cardInputValue]);

  return (
    <View style={style}>
      <View style={[styles.container, styles.shadow]}>
        <LinearGradient
          style={styles.gradientContainer}
          colors={[COLORS.dot3, COLORS.blue1]}
        />
        <View
          style={[
            styles.contentContainer,
            isChecked && styles.contentContainerChecked,
          ]}
        >
          {/* Checkbox Section */}
          <Checkbox
            ref={ref}
            value={value}
            isChecked={isChecked}
            isDisabled={isDisabled}
            isError={isError}
            onCheck={(checked) => {
              if (checked) {
                setIsChecked(true);
                setCardValue(value);
              } else {
                setIsChecked(false);
                setCardValue(null);
                setCardInputValue(null);
              }
            }}
          >
            <View style={styles.checkboxSectionContainer}>
              <Text style={styles.title}>{title}</Text>
              <Text style={styles.description}>{description}</Text>
              <TouchableOpacity
                style={styles.ctaButton}
                onPress={onPressButtonText}
              >
                <Text style={styles.ctaButtonText}>{buttonText}</Text>
              </TouchableOpacity>
            </View>
          </Checkbox>

          {/* Input Section */}
          <InputCurrency
            ref={ref}
            keyboardType="numeric"
            label={inputLabel}
            description={inputDescription}
            value={cardInputValue}
            onChangeText={(val) => {
              setCardInputValue(val);
            }}
            isError={isInputError}
            errorMessage={inputErrorMessage}
            isTextFieldDisabled={isInputFieldDisabled}
            isDisabled={isInputDisabled}
          />
        </View>
      </View>
    </View>
  );
};

export const CardWithCheckboxInput = forwardRef(cardwithcheckboxinput);
