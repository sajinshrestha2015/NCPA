import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  Platform,
  UIManager,
  LayoutAnimation,
} from "react-native";
import { minus, plus, next } from "../assets";
import styles from "./AccordianListStyle";
/**
 * @function AccordianList design used  to select your Listed items.
 * @param {Object} props
 * @returns {JSX.Element}
 */
const AccordianList = ({
  customContainerStyle = {},
  title = "Title",
  show = false,
  onToggle,
  onShowListChange = () => {},
  ...props
}) => {
  const [showList, setShowList] = useState(show);
  useEffect(() => {
    setShowList(show);
  }, [show]);
  useEffect(() => {
    if (!showList) {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    }
    onShowListChange(showList);
  }, [showList]);
  if (
    Platform.OS === "android" &&
    UIManager.setLayoutAnimationEnabledExperimental
  ) {
    UIManager.setLayoutAnimationEnabledExperimental(true); //#cannot unit tests
  }
  return (
    <View>
      <TouchableOpacity
        testID="accordianList-toggle-btn"
        accessibilityLabel="accordianList-toggle-btn"
        activeOpacity={1}
        onPress={() => {
          setShowList(!showList);
          onToggle(!showList);
        }}
        style={[
          styles.card,
          customContainerStyle,
          showList && {
            shadowColor: "#000000",
            shadowOffset: {
              width: 0,
              height: 3,
            },
            shadowOpacity: 0.18,
            shadowRadius: 4.59,
            elevation: 5,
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
        <FlatList
          showsVerticalScrollIndicator={false}
          data={[0, 1]}
          keyExtractor={(item, index) => index.toString()}
          keyboardShouldPersistTaps={"handled"}
          {...props}
        />
      )}
    </View>
  );
};

AccordianList.propTypes = {
  customContainerStyle: PropTypes.object,
  title: PropTypes.string,
  show: PropTypes.bool,
  onShowListChange: PropTypes.func,
};

export default AccordianList;
