import React, { forwardRef, useEffect, useRef } from "react";
import { Text, View } from "react-native";
import PropTypes from "prop-types";
import OTPInputView from "@twotalltotems/react-native-otp-input";
import { styles } from "./InputOTP.styles";

/**
 * @type React.ForwardRefRenderFunction<React.FunctionComponent, InputOTPPropTypes>
 */

const inputotp = (
  {
    style = {},
    errorMessage = "Invalid verification code",
    isError = false,
    pinCount = 6,
    onCodeFilled = (code = "") => {},
    onCodeChanged = (code = "") => {},
    ...props
  },
  ref
) => {
  const otpRef = useRef();
  // useEffect(() => {
  //   setTimeout(() => {
  //     try {
  //       otpRef.current.focusField(0);
  //     } catch (e) {}
  //   }, 500);
  // }, []);

  return (
    <View style={style}>
      <View style={styles.wrapper}>
        <OTPInputView
          {...props}
          ref={otpRef}
          autoFocusOnLoad={false}
          pinCount={pinCount}
          codeInputFieldStyle={[
            styles.inputBorder,
            isError && styles.inputBorderError,
          ]}
          onCodeFilled={onCodeFilled}
          onCodeChanged={onCodeChanged}
        />
      </View>
      <View>
        {isError && errorMessage && (
          <Text style={styles.errorText}>{errorMessage}</Text>
        )}
      </View>
    </View>
  );
};

export const InputOTP = forwardRef(inputotp);

const InputOTPPropTypes = {
  style: PropTypes.object,
  errorMessage: PropTypes.string,
  isError: PropTypes.bool,
  pinCount: PropTypes.number,
  onCodeFilled: PropTypes.func,
  onCodeChanged: PropTypes.func,
};

InputOTP.propTypes = InputOTPPropTypes;
