import React, { useState, forwardRef } from "react";
import { Image, Pressable, Text, TouchableOpacity, View } from "react-native";
import MaskInput, { createNumberMask } from "react-native-mask-input";
import PropTypes from "prop-types";
import { COLORS } from "@metlife-one/colors/src";
import { hideEye, showEye, disabledEye } from "../../assets";
import { styles } from "./InputCurrency.styles";
import { animated, useSpring, easings } from "@react-spring/native";

const nepalRupeesMask = createNumberMask({
  prefix: ["Rs.", " "],
  delimiter: ",",
  precision: 0,
});

/**
 * @type React.ForwardRefRenderFunction<React.FunctionComponent, InputCurrencyPropTypes>
 */

const inputcurrency = (
  {
    value,
    icon,
    style = {},
    label = "Label",
    keyboardType = "numeric",
    autoCapitalize = "none",
    maxLength,
    description = "",
    errorMessage = "",
    isError = false,
    isDisabled = false,
    isTextFieldDisabled = false,
    secureTextEntry = false,
    onChange = (event) => {},
    onChangeText = (value = "") => {},
    onPressIcon = () => {},
    ...props
  },
  ref
) => {
  const [isFocus, setIsFocus] = useState(false);
  const [maskedText, setMaskedText] = useState("");
  const [isHidden, setIsHidden] = useState(secureTextEntry);

  const inputAnimation = useSpring({
    top: isFocus || maskedText > 4 || value ? "5%" : "42%",
    fontSize: isFocus || maskedText > 4 || value ? 12 : 16,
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
          <MaskInput
            {...props}
            ref={ref}
            value={value}
            mask={value ? nepalRupeesMask : null}
            style={styles.input}
            cursorColor={COLORS.darkestgray}
            keyboardType={keyboardType}
            secureTextEntry={isHidden}
            editable={!isDisabled && !isTextFieldDisabled}
            autoCapitalize={autoCapitalize}
            maxLength={maxLength}
            onFocus={() => setIsFocus(true)}
            onBlur={() => setIsFocus(false)}
            onChange={(e) => onChange(e)}
            onChangeText={(masked, unmasked, obfuscated) => {
              onChangeText(unmasked);
              setMaskedText(masked);
            }}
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

export const InputCurrency = forwardRef(inputcurrency);

const InputCurrencyPropTypes = {
  value: PropTypes.any,
  icon: PropTypes.any,
  style: PropTypes.object,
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
  onChange: PropTypes.func,
  onChangeText: PropTypes.func,
  onPressIcon: PropTypes.func,
};

InputCurrency.propTypes = InputCurrencyPropTypes;
