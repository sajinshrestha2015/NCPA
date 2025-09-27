import React, { useState } from "react";
import { View, Text } from "react-native";
import PropTypes from "prop-types";

import { CheckBox } from "@metlife-one/checkbox";

import { styles } from "./SelectSpecificDays.styles";

const SelectSpecificDays = ({
  title = "title",
  onChangeCustomDays,
  isPrevChecked = false,
}) => {
  const [isChecked, setIsChecked] = useState(isPrevChecked);

  const handleCheckPress = () => {
    setIsChecked(!isChecked);
    onChangeCustomDays(title, !isChecked);
  };

  return (
    <View style={styles.padding}>
      <CheckBox embedStyle={{}} checked={isChecked} onClick={handleCheckPress}>
        <View style={styles.view}>
          <Text style={styles.styleTxt}>{title}</Text>
        </View>
      </CheckBox>
    </View>
  );
};

SelectSpecificDays.propTypes = {
  title: PropTypes.string,
  onChangeCustomDays: PropTypes.func,
  isPrevChecked: PropTypes.bool,
};

export default SelectSpecificDays;
