import React, { useState } from "react";
import { Search, Close } from "../assets";
import {
  View,
  TextInput,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import styles from "./SearchByInputStyle";
import * as assets from "@metlife-one/assets";
import { InputComponent } from "@metlife-one/inputcomponent";

/**
 * @function SearchByInput design used  to search items in textinput.
 * @param {Object} props
 * @returns {JSX.Element}
 */

const SearchByInput = ({
  customContainerStyle = {},
  placeholder = "Search by Medical Institution",
  value = "",
  onChangeTextForSearch = (v) => {
    __DEV__ && console.log("onChangeTextForSearch");
  },
  ...props
}) => {
  const [focused, setFocused] = useState(false);
  const [values, setValues] = useState(value);
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.searchView}>
        <InputComponent
          focused={focused}
          setFocused={(d) => {
            setFocused(d);
          }}
          secureTextEntry={false}
          disabled={false}
          onPressIn={true}
          keyboardType={"default"}
          search={true}
          testID="searchByInput-input"
          accessibilityLabel="searchByInput-input"
          style={[
            styles.inputView,
            customContainerStyle,
            { color: assets.textDarkColor },
          ]}
          value={values}
          onChangeText={(v) => {
            setValues(v);
            onChangeTextForSearch(v);
          }}
          setValue={onChangeTextForSearch}
          placeHolder={placeholder}
          placeholderTextColor={assets.darkgray}
          onCrossIconPressed={() => {
            setValues("");

            onChangeTextForSearch("");
          }}
        />
      </View>
    </KeyboardAvoidingView>
  );
};

export default SearchByInput;
