import React, { useState, useEffect, useRef } from "react";
import { Text, View, TextInput, StyleSheet } from "react-native";

const OTPInput = ({ savedOtp, errorMsg, otpValue }) => {
  const [otpArray, setOtpArray] = useState([]);
  let otpString = "";

  // TextInput refs to focus programmatically while entering OTP
  const firstTextInputRef = useRef();
  const secondTextInputRef = useRef();
  const thirdTextInputRef = useRef();
  const fourthTextInputRef = useRef();
  const fifthTextInputRef = useRef();
  const sixthTextInputRef = useRef();
  const onOtpChange = (index) => {
    return (value) => {
      const filterValue = value.replace(/[^0-9]/g, "");
      const otpArrayCopy = otpArray.concat();
      otpArrayCopy[index] = filterValue;
      setOtpArray(otpArrayCopy);
      if (isNaN(Number(filterValue))) {
        // do nothing when a non digit is pressed
        __DEV__ && console.log("do nothing");
        return;
      }
      otpValue(otpArrayCopy.join(""));

      // auto focus to next InputText if value is not blank
      if (filterValue !== "") {
        if (index === 0) {
          secondTextInputRef.current.focus();
        } else if (index === 1) {
          thirdTextInputRef.current.focus();
        } else if (index === 2) {
          fourthTextInputRef.current.focus();
        } else if (index === 3) {
          fifthTextInputRef.current.focus();
        } else if (index === 4) {
          sixthTextInputRef.current.focus();
        }
      } else if (value == "") {
        if (index === 1) {
          firstTextInputRef.current.focus();
        } else if (index === 2) {
          secondTextInputRef.current.focus();
        } else if (index === 3) {
          thirdTextInputRef.current.focus();
        } else if (index === 4) {
          fourthTextInputRef.current.focus();
        } else if (index === 5) {
          fifthTextInputRef.current.focus();
        }
      }
    };
  };

  useEffect(() => {
    if (savedOtp !== "") {
      otpValue(savedOtp);
      let otpArr = [];
      for (let i = 0; i < 6; i++) {
        otpArr[i] = savedOtp?.charAt(i);
      }
      setOtpArray(otpArr);
    }
  }, [savedOtp]);

  return (
    <View>
      <View style={{ flexDirection: "row" }}>
        {[
          firstTextInputRef,
          secondTextInputRef,
          thirdTextInputRef,
          fourthTextInputRef,
          fifthTextInputRef,
          sixthTextInputRef,
        ].map((textInputRef, index) => (
          <TextInput
            key={index}
            style={[styles.input]}
            value={otpArray[index]}
            maxLength={1}
            type="number"
            keyboardType={"number-pad"}
            autoFocus={index === 0 ? true : undefined}
            onChangeText={onOtpChange(index)}
            ref={textInputRef}
            autoComplete="sms-otp"
            textContentType="oneTimeCode"
          />
        ))}
      </View>
      {errorMsg && (
        <View>
          <Text style={[styles.errorText]}>{errorMsg}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    borderBottomWidth: 2,
    borderBottomColor: "#007ABC",
    marginStart: 5,
    marginBottom: 10,
    marginTop: 15,
    width: 52.62,
    height: 64,
    textAlign: "center",
    fontSize: 28,
  },
  errorText: {
    color: "#DD2224",
    fontSize: 12,
    textAlign: "left",
    marginTop: -5,
    marginStart: 5,
  },
});

export default OTPInput;
