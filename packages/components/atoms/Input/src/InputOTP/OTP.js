import React, { useState, useRef } from "react";
import { Platform, TextInput, View } from "react-native";
import { useTimeout } from "@metlife-apac/react-hooks";

const NUMBER_OF_INPUTS = 6;

export const OTP = ({ onChange = (value) => {} }) => {
  const [values, setValues] = useState(["", "", "", "", "", ""]);
  const itemsRef = useRef([]);

  const applyOTPCodeToInputs = (code) => {
    const codeArray = code.split("");
    codeArray.forEach((char, index) => {
      const input = itemsRef.current[index];
      if (input) {
        input.setNativeProps({
          text: char,
        });
      }
    });
    const lastInput = itemsRef.current[itemsRef.current.length - 1];
    if (lastInput) {
      lastInput.focus();
      onChange(code);
    }
  };

  return (
    <View
      style={{ flex: 1, flexDirection: "row", justifyContent: "space-around" }}
    >
      {Array.from({ length: NUMBER_OF_INPUTS }, (_, index) => (
        <TextInput
          style={{
            paddingLeft: Platform.OS === "ios" ? 0 : 0,
            paddingRight: Platform.OS === "ios" ? 10 : 0,
          }}
          ref={(el) => (itemsRef.current[index] = el)}
          key={index}
          keyboardType={"numeric"}
          placeholder={"X"}
          value={values[index]}
          defaultValue=""
          // first input can have a length of 6 because they paste their code into it
          maxLength={index === 0 ? 6 : 1}
          onChange={(event) => {
            const { text } = event.nativeEvent;

            // only continue one if we see a text of length 1 or 6
            if (text.length === 0 || text.length === 1 || text.length === 6) {
              if (text.length === 6) {
                applyOTPCodeToInputs(text);
                return;
              }
              // going forward, only if text is not empty
              if (text.length === 1 && index !== NUMBER_OF_INPUTS - 1) {
                const nextInput = itemsRef.current[index + 1];
                if (nextInput) {
                  nextInput.focus();
                }
              }
            }
            // determine new value
            const newValues = [...values];
            newValues[index] = text;

            // update state
            setValues(newValues);
            // also call callback as a flat string
            onChange(newValues.join(""));
          }}
          onKeyPress={(event) => {
            if (event.nativeEvent.key === "Backspace") {
              // going backward:
              if (index !== 0) {
                const previousInput = itemsRef.current[index - 1];
                if (previousInput) {
                  previousInput.focus();
                  return;
                }
              }
            }
          }}
          textContentType="oneTimeCode"
        />
      ))}
    </View>
  );
};
