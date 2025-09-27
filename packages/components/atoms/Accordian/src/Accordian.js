import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Platform,
  UIManager,
  LayoutAnimation,
} from "react-native";
import { minus, plus } from "../assets";
import styles from "./AccordianStyle";
/**
 * @function Accordian Generic accodian design to receive props and children.
 * @param {Object} props
 * @returns {JSX.Element}
 */
const Accordian = ({
  title = "testing",
  children,
  show = false,
  customContainerStyle = {},
  onPress = () => {
    __DEV__ && console.log(`Accordion Pressed`);
  },
  ...props
}) => {
  const [showList, setShowList] = useState(show);

  if (
    Platform.OS === "android" &&
    UIManager.setLayoutAnimationEnabledExperimental
  ) {
    UIManager.setLayoutAnimationEnabledExperimental(true); //#cannot unit tests
  }
  return (
    <View style={{ overflow: "hidden" }}>
      <TouchableOpacity
        testID="accordianList-toggle-btn"
        accessibilityLabel="accordianList-toggle-btn"
        activeOpacity={1}
        onPress={() => {
          setShowList(!showList);
          onPress();
          LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        }}
        style={[
          styles.card,
          customContainerStyle,
          showList && {
            shadowColor: "#000000",
            shadowOffset: {
              width: 0,
              height: 1,
            },
            shadowOpacity: 0.18,
            shadowRadius: 1.4,

            elevation: 2,
            zIndex: 9999,
          },
        ]}
      >
        <View style={styles.txtView}>
          <Text style={styles.titleTxt}>{title}</Text>
        </View>
        <View>
          <Image
            resizeMode="contain"
            source={showList ? minus : plus}
            style={styles.cardIcon}
          />
        </View>
      </TouchableOpacity>
      {showList && (
        <View style={styles.content} {...props}>
          {children}
        </View>
      )}
    </View>
  );
};

Accordian.propTypes = {
  customContainerStyle: PropTypes.object,
  title: PropTypes.string,
  show: PropTypes.bool,
  children: PropTypes.any,
};

export default Accordian;
