import React, { forwardRef } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import PropTypes from "prop-types";
import LinearGradient from "react-native-linear-gradient";
import { Checkbox } from "@metlife-one/metlife-one-checkbox";
import { COLORS } from "@metlife-one/colors/src";
import { styles } from "./CardWithCheckbox.styles";

const cardwithcheckbox = (
  {
    children,
    style,
    value,
    title = "Title",
    description = "Description",
    buttonText = "View more",
    onPressButtonText = () => {},
    isChecked = false,
    isDisabled = false,
    isError = false,
    onCheck = (checked = true) => {},
    onCheckWithValue = (value) => {},
  },
  ref
) => {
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
            onCheck={(checked) => onCheck(checked)}
            onCheckWithValue={(value) => onCheckWithValue(value)}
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

          {/* Coverage Section */}
          {children}
        </View>
      </View>
    </View>
  );
};

export const CardWithCheckbox = forwardRef(cardwithcheckbox);

CardWithCheckbox.propTypes = {
  children: PropTypes.node,
  style: PropTypes.object,
  value: PropTypes.any,
  title: PropTypes.string,
  description: PropTypes.string,
  buttonText: PropTypes.string,
  onPressButtonText: PropTypes.func,
  isChecked: PropTypes.bool,
  isDisabled: PropTypes.bool,
  isError: PropTypes.bool,
  onCheck: PropTypes.func,
  onCheckWithValue: PropTypes.func,
};
