import { Text, View, TouchableOpacity, Image } from "react-native";
import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";

import { next, tick } from "../assets";
import styles from "./AccordianSubListStyle";

/**
 * @function AccordianSubList design used  to select subitems of your Listed items.
 * @param {Object} props
 * @returns {JSX.Element}
 */

const AccordianSubList = ({
  customContainerStyle = {},
  title = "title",
  onPress,
  onSelectRadio = false,
  onSelectCheckbox = false,
  selected = false,
  ...props
}) => {
  const [onSelect, setOnSelect] = useState(selected);

  useEffect(() => {
    setOnSelect(selected);
  }, [selected]);

  return (
    <View
      style={[
        styles.styleCard,
        customContainerStyle,
        { elevation: 7, zIndex: 9998 },
      ]}
      {...props}
    >
      {onSelectRadio && (
        <TouchableOpacity
          activeOpacity={0.8}
          testID="accordianSubList-radio-btn"
          accessibilityLabel="accordianSubList-radio-btn"
          onPress={() => {
            setOnSelect(!onSelect);
            onSelectRadio(!onSelect);
          }}
          style={styles.radioButton}
        >
          {onSelect && <View style={styles.radioButton1} />}
        </TouchableOpacity>
      )}
      {onSelectCheckbox && (
        <TouchableOpacity
          activeOpacity={0.8}
          testID="accordianSubList-checkbox-btn"
          accessibilityLabel="accordianSubList-checkbox-btn"
          onPress={() => {
            setOnSelect(!onSelect);
            onSelectCheckbox(!onSelect);
          }}
          style={styles.checkBox}
        >
          {onSelect && (
            <Image resizeMode="contain" source={tick} style={styles.TickIcon} />
          )}
        </TouchableOpacity>
      )}

      <View style={styles.styleCard1}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            if (onSelectRadio) {
              onSelectRadio(!onSelect);
            } else {
              onSelectCheckbox(!onSelect);
            }
          }}
          style={styles.wrapTxt}
        >
          <Text style={styles.styleTxt}>{title}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.wrapBtn} onPress={onPress}>
          <Image resizeMode="contain" source={next} style={styles.styleIcon} />
        </TouchableOpacity>
      </View>
    </View>
  );
};
AccordianSubList.propTypes = {
  customContainerStyle: PropTypes.object,
  title: PropTypes.string,
  onSelectRadio: PropTypes.any,
  onSelectCheckbox: PropTypes.any,
};

export default AccordianSubList;
