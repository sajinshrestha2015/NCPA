import React, { useState, useEffect } from "react";
import { View, TextInput, Text, Image, TouchableOpacity } from "react-native";
import { Controller } from "react-hook-form";

import PropTypes from "prop-types";

import style from "./TextInputController.styles";
import { COLORS } from "../assets/styles/colors";
import { isEmpty } from "class-validator";

/**
 * @function TextInputController Two new props search and onSearchIconPress added to the component in other screens and added props type to it.
 * @param {boolean} search
 * @param {function} onSearchIconPress
 * @returns {JSX.Element}
 */

const TextInputController = ({
  placeHolder = "",
  secureTextEntry = false,
  errMsg = "",
  disabled = false,
  description = "",
  keyboardType = "default",
  dotcolor = "#000000",
  search = false,
  isQuestion = false,
  QHandler,
  onSearchIconPress,
  refField = undefined,
  blurOnSubmit = false,
  icon = false,
  isTouchable = false,
  onClickTextBox = () => {},
  // controller props
  control,
  fieldName = "fieldName",
  validationRules = {},
  showRightTxt = false,
  rightTxt = "Change Region",
  onPressRightTxt = () => {},
  ...restProps
}) => {
  const [isSecureTextEntry, setIsSecureTextEntry] = useState(secureTextEntry);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (disabled) {
      setIsSecureTextEntry(true);
    }
  }, []);

  const getBorderBottomColor = () => {
    /*
    if (focused) {
      return "#EE6600"
    }*/
    if (disabled) {
      return COLORS.darkgray;
    }

    if (errMsg) {
      return COLORS.berry;
    } else {
      return COLORS.blue2;
    }
  };

  const getBackgroundColor = () => {
    if (disabled) {
      return COLORS.lightgray2;
    } else {
      return COLORS.white;
    }
  };

  return (
    <>
      <Controller
        control={control}
        render={({ field: { onChange, value, ref } }, ...props) => (
          <TouchableOpacity
            testID="textInputController-text-btn"
            accessibilityLabel="textInputController-text-btn"
            onPress={onClickTextBox}
            disabled={!isTouchable}
            style={[
              style.container,
              {
                backgroundColor: getBackgroundColor(),
              },
            ]}
          >
            {/* {value?.length > 0 && ( */}
            {(focused || !isEmpty(value)) && (
              <Text style={style.placeholder}>{placeHolder}</Text>
            )}
            {/* )} */}
            <View
              pointerEvents={isTouchable ? "none" : "auto"}
              style={[
                style.wrapper,
                { borderBottomColor: getBorderBottomColor() },
              ]}
            >
              <TextInput
                ref={ref}
                placeholder={focused ? "" : placeHolder}
                placeholderTextColor={COLORS.darkgray}
                style={[style.input, { color: dotcolor }]}
                value={value}
                onChangeText={(text) => onChange(text)}
                secureTextEntry={isSecureTextEntry}
                testID="textInputController-text-input"
                accessibilityLabel="textInputController-text-input"
                onFocus={() => {
                  setFocused(true);
                }}
                onBlur={() => {
                  setFocused(false);
                }}
                editable={disabled ? false : true}
                selectTextOnFocus={disabled ? false : true}
                keyboardType={keyboardType}
                blurOnSubmit={blurOnSubmit}
                {...restProps}
              />
              {secureTextEntry && (
                <View>
                  {disabled && isSecureTextEntry ? (
                    <Image
                      source={require("../assets/icons/disable-eye.png")}
                    />
                  ) : (
                    <TouchableOpacity
                      testID="textInputController-eye-btn"
                      accessibilityLabel="textInputController-eye-btn"
                      onPress={() => {
                        setIsSecureTextEntry(!isSecureTextEntry);
                      }}
                    >
                      <Image
                        source={
                          isSecureTextEntry
                            ? require("../assets/icons/hide-eye.png")
                            : require("../assets/icons/show-eye.png")
                        }
                        style={style.eyeIcon}
                      />
                    </TouchableOpacity>
                  )}
                </View>
              )}
              {isQuestion && (
                <View>
                  <TouchableOpacity onPress={QHandler}>
                    <Image
                      source={require("../assets/icons/question.png")}
                      style={style.eyeIcon}
                    />
                  </TouchableOpacity>
                </View>
              )}
              {search && (
                <TouchableOpacity onPress={onSearchIconPress}>
                  <Image
                    source={require("../assets/icons/search.png")}
                    style={style.eyeIcon}
                  />
                </TouchableOpacity>
              )}

              {icon && <Image source={icon} style={style.eyeIcon} />}

              {showRightTxt && (
                <Text onPress={onPressRightTxt} style={style.rightTxt}>
                  {rightTxt}
                </Text>
              )}
            </View>
          </TouchableOpacity>
        )}
        name={fieldName}
        rules={validationRules}
      />

      {errMsg && (
        <Text
          testID={restProps?.testID + "-err"}
          accessibilityLabel={restProps?.testID + "-err"}
          style={style.error}
          numberOfLines={2}
        >
          {errMsg}
        </Text>
      )}

      {description && <Text style={style.description}>{description}</Text>}
    </>
  );
};

TextInputController.propTypes = {
  placeHolder: PropTypes.string,
  secureTextEntry: PropTypes.bool,
  errMsg: PropTypes.string,
  disabled: PropTypes.bool,
  description: PropTypes.string,
  keyboardType: PropTypes.string,
  dotcolor: PropTypes.string,
  search: PropTypes.bool,
  onSearchIconPress: PropTypes.func,
  refField: PropTypes.any,
  icon: PropTypes.any,
  isTouchable: PropTypes.bool,
  onClickTextBox: PropTypes.func,
  control: PropTypes.any.isRequired,
  fieldName: PropTypes.string.isRequired,
  validationRules: PropTypes.object,
  showRightTxt: PropTypes.bool,
  rightTxt: PropTypes.string,
  onPressRightTxt: PropTypes.func,
};
export default TextInputController;
