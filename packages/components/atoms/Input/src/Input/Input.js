import React, { useState, useEffect, forwardRef, useRef } from "react";
import {
  Image,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import PropTypes from "prop-types";
import { COLORS } from "@metlife-one/colors/src";
import { hideEye, showEye, disabledEye } from "../../assets";
import { styles } from "./Input.styles";
import { animated, useSpring, easings } from "@react-spring/native";

/**
 * @type React.ForwardRefRenderFunction<React.FunctionComponent, InputPropTypes>
 */

const input = (
  {
    value,
    icon,
    style = {},
    inputTextStyle = {},
    label = "Label",
    keyboardType = "default",
    autoCapitalize = "none",
    maxLength,
    description = "",
    errorMessage = "",
    isError = false,
    isDisabled = false,
    isTextFieldDisabled = false,
    secureTextEntry = false,
    onBlur = () => {},
    onChange = (event) => {},
    onChangeText = (value = "") => {},
    onPressIcon = () => {},

    onFocus = () => {},
    ...props
  },
  ref
) => {
  const [isFocus, setIsFocus] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [isHidden, setIsHidden] = useState(secureTextEntry);

  const inputAnimation = useSpring({
    top: isFocus || isTyping || value ? "5%" : "42%",
    fontSize: isFocus || isTyping || value ? 12 : 16,
    config: {
      easing: easings.easeOutQuart,
      duration: 150,
    },
  });

  return (
    <View style={style}>
      <View
        style={[
          styles.container,
          isError && styles.containerError,
          isDisabled && styles.containerDisabled,
        ]}
      >
        <animated.Text style={[styles.labelDefault, inputAnimation]}>
          {label}
        </animated.Text>
        <View style={styles.wrapper}>
          <TextInput
            {...props}
            ref={ref}
            value={value}
            style={[styles.input, inputTextStyle]}
            cursorColor={COLORS.darkestgray}
            keyboardType={keyboardType}
            secureTextEntry={isHidden}
            editable={!isDisabled && !isTextFieldDisabled}
            autoCapitalize={autoCapitalize}
            maxLength={maxLength}
            onFocus={() => {
              onFocus();
              setIsFocus(true);
            }}
            onBlur={() => {
              onBlur();
              setIsFocus(false);
            }}
            onChange={(e) => {
              setIsTyping(e.nativeEvent.text.length > 0);
              onChange(e);
            }}
            onChangeText={onChangeText}
            keyboardShouldPersistTaps="always"
          />
          {secureTextEntry && !icon && !isDisabled && (
            <TouchableOpacity onPress={() => setIsHidden(!isHidden)}>
              <Image
                style={styles.icon}
                source={isHidden ? hideEye : showEye}
              />
            </TouchableOpacity>
          )}
          {icon && !secureTextEntry && !isDisabled && (
            <TouchableOpacity onPress={onPressIcon}>
              <Image style={styles.icon} source={icon} />
            </TouchableOpacity>
          )}
          {icon && !secureTextEntry && isDisabled && (
            <Pressable>
              <Image
                style={[styles.icon, isDisabled && styles.iconDisabled]}
                source={icon}
              />
            </Pressable>
          )}
          {secureTextEntry && isDisabled && (
            <Pressable>
              <Image style={styles.icon} source={disabledEye} />
            </Pressable>
          )}
        </View>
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
  );
};

export const Input = forwardRef(input);

const InputPropTypes = {
  value: PropTypes.any,
  icon: PropTypes.any,
  style: PropTypes.object,
  inputTextStyle: PropTypes.object,
  label: PropTypes.string,
  keyboardType: PropTypes.string,
  autoCapitalize: PropTypes.oneOf(["none", "words", "sentences", "characters"]),
  maxLength: PropTypes.number,
  description: PropTypes.string,
  errorMessage: PropTypes.string,
  isError: PropTypes.bool,
  isDisabled: PropTypes.bool,
  isTextFieldDisabled: PropTypes.bool,
  secureTextEntry: PropTypes.bool,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
  onChangeText: PropTypes.func,
  onPressIcon: PropTypes.func,
};

Input.propTypes = InputPropTypes;
