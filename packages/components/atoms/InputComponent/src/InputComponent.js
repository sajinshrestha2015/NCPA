import React, { useState, useEffect } from "react";
import { View, TextInput, Text, Image, TouchableOpacity } from "react-native";
import PropTypes from "prop-types";

import style from "./InputComponent.styles";
import { COLORS } from "../assets/styles/colors";
import { isEmpty } from "lodash";
/**
 * @function InputComponent Two new props search and onSearchIconPress added to the component in other screens and added props type to it.
 * @param {boolean} search
 * @param {function} onSearchIconPress
 * @returns {JSX.Element}
 */

const InputComponent = ({
  value = "",
  setValue = () => __DEV__ && console.log("set state"),
  placeHolder = "",
  secureTextEntry = false,
  errMsg = "",
  disabled = false,
  description = "",
  keyboardType = "default",
  dotcolor = "",
  search = false,
  isQuestion = false,
  QHandler,
  onPressIn = false,
  onSearchIconPress = () => __DEV__ && console.log("on search icon press"),
  refField = undefined,
  focused = false,
  setFocused = () => __DEV__ && console.log("setFocused"),
  onCrossIconPressed = () => __DEV__ && console.log("onCrossIconPressed"),
  ...props
}) => {
  const [isSecureTextEntry, setIsSecureTextEntry] = useState(secureTextEntry);

  useEffect(() => {
    if (disabled) {
      setIsSecureTextEntry(true);
    }
  }, []);
  const onChangeText = (setValue) => {
    //{onChangeText(value)}//{(newText) => setText(newText)}//
    //setText = setValue;
    //__DEV__ && console.log(value.length);
    return setValue;
  };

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
    <View
      style={[
        style.container,
        { backgroundColor: getBackgroundColor() },
        errMsg && style.containerError,
      ]}
    >
      {(focused || value.length > 0) && (
        <Text style={style.placeholder}>{placeHolder}</Text>
      )}
      <View
        style={[style.wrapper, { borderBottomColor: getBorderBottomColor() }]}
      >
        <TextInput
          ref={refField}
          placeholder={focused ? "" : placeHolder}
          placeholderTextColor={COLORS.darkgray}
          style={[style.input, { color: dotcolor || COLORS.black }]}
          value={value}
          onChangeText={onChangeText(setValue)}
          secureTextEntry={isSecureTextEntry}
          testID="inputComponent-text-input"
          accessibilityLabel="inputComponent-text-input"
          // onPressIn={onSearchIconPress} //TODO pressIn testing
          onFocus={() => {
            setFocused(true);
          }}
          onBlur={() => {
            if (value.length === 0) {
              setFocused(false);
            } else {
              setFocused(true);
            }
          }}
          editable={disabled ? false : true}
          selectTextOnFocus={disabled ? false : true}
          keyboardType={keyboardType ?? "default"}
          {...props}
        />
        {secureTextEntry && (
          <View>
            {disabled && isSecureTextEntry ? (
              <Image source={require("../assets/icons/disable-eye.png")} />
            ) : (
              <TouchableOpacity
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
          <>
            {isEmpty(value) ? (
              <TouchableOpacity
                onPress={() => {
                  onSearchIconPress();
                }}
                testID="inputComponent-search-btn"
                accessibilityLabel="inputComponent-search-btn"
              >
                <Image
                  source={require("../assets/icons/search.png")}
                  style={style.eyeIcon}
                />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                testID="searchAutoCompleteInput-close-btn"
                accessibilityLabel="searchAutoCompleteInput-close-btn"
                onPress={() => {
                  setValue("");
                  onCrossIconPressed();
                  setFocused(false);
                }}
              >
                <Image
                  source={require("../assets/icons/close.png")}
                  style={style.eyeIcon}
                />
              </TouchableOpacity>
            )}
          </>
        )}
      </View>

      {errMsg && (
        <Text
          testID={props?.testID + "-err"}
          accessibilityLabel={props?.testID + "-err"}
          style={style.error}
        >
          {errMsg}
        </Text>
      )}
      {description && <Text style={style.description}>{description}</Text>}
    </View>
  );
};

InputComponent.propTypes = {
  value: PropTypes.string,
  setValue: PropTypes.func,
  placeHolder: PropTypes.string,
  secureTextEntry: PropTypes.bool,
  errMsg: PropTypes.any,
  disabled: PropTypes.bool,
  description: PropTypes.string,
  keyboardType: PropTypes.string,
  dotcolor: PropTypes.string,
  search: PropTypes.bool,
  onSearchIconPress: PropTypes.func,
  refField: PropTypes.any,
};
export default InputComponent;
