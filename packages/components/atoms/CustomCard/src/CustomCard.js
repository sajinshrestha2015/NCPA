import React, { useState, useEffect } from "react";
import { View, TextInput, Text, Image, TouchableOpacity } from "react-native";
import style from "./CustomCard.styles";
import { COLORS } from "../assets/styles/colors";

const CustomCard = ({
  value,
  setValue,
  placeHolder,
  secureTextEntry,
  errMsg,
  disabled,
  description,
  keyboardType,
}) => {
  const [text, setText] = useState("");
  const [isSecureTextEntry, setIsSecureTextEntry] = useState(secureTextEntry);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (disabled) {
      setIsSecureTextEntry(true);
    }
  });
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
    <View style={[style.container, { backgroundColor: getBackgroundColor() }]}>
      {value.length > 0 && <Text style={style.placeholder}>{placeHolder}</Text>}
      <View
        style={[style.wrapper, { borderBottomColor: getBorderBottomColor() }]}
      >
        <TextInput
          placeholder={placeHolder}
          placeholderTextColor={COLORS.darkgray}
          style={style.input}
          value={value}
          onChangeText={onChangeText(setValue)}
          secureTextEntry={isSecureTextEntry}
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
          keyboardType={keyboardType ?? "default"}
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
      </View>
      {errMsg && <Text style={style.error}>{errMsg}</Text>}
      {description && <Text style={style.description}>{description}</Text>}
    </View>
  );
};

export default CustomCard;
