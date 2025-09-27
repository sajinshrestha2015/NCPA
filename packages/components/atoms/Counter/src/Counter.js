import React, { useState, useEffect } from "react";
import { View, TextInput, Text, Pressable, Animated } from "react-native";
import style from "./Counter.styles";
import { COLORS } from "../assets/styles/colors";

const Counter = ({
  value,
  setValue,
  placeHolder,
  errMsg,
  disabled,
  description,
  textStyle,
  minus = 0,
  plus = 0,
}) => {
  const [text, setText] = useState("");
  const [focused, setFocused] = useState(false);
  const [inputVal, setInputVal] = useState(value ? Number(value) : 0);
  const offset = new Animated.Value(1);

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

  const pressMinus = (num) => {
    setInputVal(Number(inputVal) - num);
  };

  const pressPlus = (num) => {
    setInputVal(Number(inputVal) + num);
  };

  return (
    <View style={[style.container]}>
      <View style={[style.row]}>
        <Pressable
          onPress={() => pressMinus(minus)}
          // onPress={() => { }}
          style={({ pressed }) => [
            style.btnContainer,
            {
              backgroundColor: pressed
                ? "#0061A0"
                : disabled
                ? "#D9D9D6"
                : "#FFFFFF",
              borderColor: "#007ABC",
              borderWidth: disabled ? null : 2,
            },
            style,
          ]}
          disabled={disabled}
          testID={"MinusButton"}
          accessibilityLabel={"MinusButton"}
        >
          <Animated.View style={{ opacity: offset }}>
            <Text
              style={[
                style.text,
                { color: disabled ? "#75787B" : "#007ABC" },
                textStyle,
              ]}
            >
              {"-"}
            </Text>
          </Animated.View>
        </Pressable>

        {/* {value.length > 0 && <Text style={style.placeholder}>{placeHolder}</Text>} */}
        <View
          style={[style.wrapper, { borderBottomColor: getBorderBottomColor() }]}
        >
          <TextInput
            placeholder={placeHolder}
            placeholderTextColor={COLORS.darkgray}
            style={style.input}
            value={inputVal.toString()}
            onChangeText={onChangeText(setValue)}
            testID="title"
            accessibilityLabel="title"
            onFocus={() => {
              setFocused(true);
            }}
            onBlur={() => {
              setFocused(false);
            }}
            editable={disabled ? false : true}
            selectTextOnFocus={disabled ? false : true}
            keyboardType={"number-pad"}
          />
        </View>
        <Pressable
          onPress={() => pressPlus(plus)}
          // onPress={() => { }}
          style={({ pressed }) => [
            style.btnContainer,
            {
              backgroundColor: pressed
                ? "#0061A0"
                : disabled
                ? "#D9D9D6"
                : "#FFFFFF",
              borderColor: "#007ABC",
              borderWidth: disabled ? null : 2,
            },
            style,
          ]}
          disabled={disabled}
          testID={"PlusButton"}
          accessibilityLabel={"PlusButton"}
        >
          <Animated.View style={{ opacity: offset }}>
            <Text
              style={[
                style.text,
                { color: disabled ? "#75787B" : "#007ABC" },
                textStyle,
              ]}
            >
              {"+"}
            </Text>
          </Animated.View>
        </Pressable>
      </View>
      {errMsg && <Text style={style.error}>{errMsg}</Text>}
      {description && <Text style={style.description}>{description}</Text>}
    </View>
  );
};

export default Counter;
